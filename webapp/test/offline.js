/**
 * Starts the app with sample data, for tests without an SAP system and without a launchpad.
 * Only offline.html loads this file. The app itself does not know about it.
 *
 * offline.html?create=error   the backend refuses the delivery
 * offline.html?create=empty   the backend answers without any message
 */
sap.ui.define([
	"sap/ui/core/Component",
	"sap/ui/core/ComponentContainer",
	"sap/ui/thirdparty/jquery",
	"com/bosch/rb1m/sd/sd_subcontr/service/Service",
	"com/bosch/rb1m/sd/sd_subcontr/model/models"
], function (Component, ComponentContainer, jQuery, Service, models) {
	"use strict";

	const APP = "com.bosch.rb1m.sd.sd_subcontr";
	const sCreateMode = new URLSearchParams(window.location.search).get("create");
	let iDelivery = 80000000;

	/* ---- Launchpad: only the two services that the app uses. Saved views go to the local storage ---- */

	function createContainer(sContainerKey) {
		const sStorageKey = "offline-test." + sContainerKey.trim();
		const oItems = JSON.parse(window.localStorage.getItem(sStorageKey) || "{}");
		return {
			getItemValue: function (sKey) { return oItems[sKey]; },
			setItemValue: function (sKey, vValue) { oItems[sKey] = vValue; },
			save: function () {
				window.localStorage.setItem(sStorageKey, JSON.stringify(oItems));
				return new jQuery.Deferred().resolve().promise();
			}
		};
	}

	function mockLaunchpad() {
		const mServices = {
			UserInfo: { getId: function () { return "TESTUSER"; } },
			Personalization: {
				constants: { keyCategory: { FIXED_KEY: "FIXED_KEY" }, writeFrequency: { LOW: "LOW" } },
				getPersonalizationContainer: function (sKey) {
					return new jQuery.Deferred().resolve(createContainer(sKey)).promise();
				}
			}
		};
		sap.ushell = { Container: { getServiceAsync: function (sName) { return Promise.resolve(mServices[sName]); } } };
	}

	/* ---- Backend: the sample rows of model/models.js in the format of the OData service ---- */

	function respondLater(oResult) {
		return new Promise(function (resolve) { setTimeout(resolve, 500, oResult); });
	}

	function getSampleData() {
		const oData = models.fnCreateMockData();
		const setIsMain = function (aEntries, bIsMain) {
			return aEntries.map(function (oEntry) { return Object.assign({}, oEntry, { IsMain: bIsMain }); });
		};
		return {
			_HeaderNav: setIsMain(oData.Header, true).concat(setIsMain(oData.SubHeader, false)),
			_ItemsNav: setIsMain(oData.Items, true).concat(setIsMain(oData.SubItems, false)),
			_Message: []
		};
	}

	// The real service returns every column, also those that the app does not send
	function getEmptyColumns() {
		const oColumns = {};
		for (let i = 1; i <= 25; i++) {
			oColumns["Col" + i] = "";
		}
		return oColumns;
	}

	function createDelivery(oPayload) {
		if (sCreateMode === "error") {
			return respondLater().then(function () {
				return Promise.reject({ error: { message: "Offline test: the backend refused the delivery" } });
			});
		}
		if (sCreateMode === "empty") {
			return respondLater({ _HeaderNav: [], _ItemsNav: [], _Message: [] });
		}
		iDelivery++;
		return respondLater({
			_HeaderNav: getSampleData()._HeaderNav,
			// Delivered components get the delivery number and can no longer be edited
			_ItemsNav: oPayload._ItemsNav.map(function (oItem) {
				return Object.assign(getEmptyColumns(), oItem, oItem.IsMain ? {} : { Col6: String(iDelivery), EditDelQty: false });
			}),
			_Message: [{ MsgType: "S", MsgContent: "Offline test: delivery " + iDelivery + " created" }]
		});
	}

	function mockValueHelp(aFields) {
		return function () {
			const aRows = ["1001", "1002", "1003"].map(function (sValue) {
				return aFields.reduce(function (oRow, sField, iIndex) {
					oRow[sField] = iIndex === 0 ? sValue : sField + " " + sValue;
					return oRow;
				}, {});
			});
			return respondLater({ oData: aRows, oCount: aRows.length });
		};
	}

	function mockService() {
		Service.queryProcessDeepEntity = function () { return respondLater(getSampleData()); };
		Service.postProcessCreateDeepEntity = createDelivery;
		Service.getPlantSet = mockValueHelp(["Plant", "PlantName"]);
		Service.getShippingPointSet = mockValueHelp(["ShippingPoint", "ShippingPointName", "Plant", "LoadingGroup"]);
		Service.getVendorSet = mockValueHelp(["VendorID", "VendorName1"]);
		Service.getPONoSet = mockValueHelp(["PurcOrdId", "PurchaseOrderType", "PurchaseOrderDate", "CompanyCode"]);
		Service.getWareHNoSet = mockValueHelp(["WareHNo", "WareHDescr"]);
		Service.getStorTypSet = mockValueHelp(["StorTypId", "Description", "WareHNo"]);
		Service.getStorBinSet = mockValueHelp(["StorBinId", "StorTypId", "WareHNo"]);
		Service.getAssePrdSet = mockValueHelp(["AssePrdId", "PrdGroup", "Description"]);
		Service.getCompoSet = mockValueHelp(["CompoId", "CompoGroup", "Description", "LoadingGroup", "ShippingPoint", "Plant"]);
	}

	/* ---- Start ---- */

	async function start() {
		mockLaunchpad();
		mockService();

		// The OData model would call the SAP system at the start, and nothing needs it here
		const oResponse = await fetch(sap.ui.require.toUrl("com/bosch/rb1m/sd/sd_subcontr/manifest.json"));
		const oManifest = await oResponse.json();
		delete oManifest["sap.ui5"].models.mainService;

		const oComponent = await Component.create({
			name: APP,
			manifest: oManifest,
			// Fills the mandatory fields, so that "Continue" can be pressed at once
			componentData: { startupParameters: { Plant: ["1001"], ShippingPoint: ["1001"], Warehouse: ["1001"] } }
		});
		new ComponentContainer({ component: oComponent, height: "100%" }).placeAt("content");
	}

	start();
});
