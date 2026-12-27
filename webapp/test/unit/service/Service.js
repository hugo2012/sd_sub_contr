/*global QUnit*/

sap.ui.define([
	"com/bosch/rb1m/sd/sdsubcontr/service/Service",
	"sap/ui/core/Messaging",
	"sap/ui/core/message/Message"
], function (Service, Messaging, Message) {
	"use strict";

	// Fake of the V4 list binding. As in the real model, created() stays pending after a failed POST.
	function initService(bSuccess, oLog) {
		var fnCompleted;
		var oContext = {
			created: function () { return bSuccess ? Promise.resolve() : new Promise(function () {}); },
			getObject: function () { return { MainId: 1 }; },
			delete: function () { oLog.deleted = true; return Promise.resolve(); }
		};
		var oBinding = {
			attachCreateCompleted: function (fn) { fnCompleted = fn; },
			create: function (oData, bSkipRefresh) {
				oLog.skipRefresh = bSkipRefresh;
				setTimeout(function () {
					if (!bSuccess) {
						Messaging.addMessages(new Message({ message: "Plant locked", type: "Error" }));
					}
					fnCompleted({ getParameter: function (s) { return { success: bSuccess, context: oContext }[s]; } });
				}, 0);
				return oContext;
			}
		};
		Service.init({
			getOwnerComponent: function () {
				return { getModel: function () { return { bindList: function () { return oBinding; } }; } };
			}
		});
	}

	QUnit.module("Service deep create");

	QUnit.test("Resolves with the created entity", async function (assert) {
		var oLog = {};
		initService(true, oLog);
		assert.deepEqual(await Service.postProcessCreateDeepEntity({}), { MainId: 1 });
		assert.strictEqual(oLog.skipRefresh, true, "the response is not overwritten by a refresh");
	});

	["postProcessCreateDeepEntity", "queryProcessDeepEntity"].forEach(function (sMethod) {
		QUnit.test(sMethod + " rejects with the backend message", async function (assert) {
			var oLog = {};
			initService(false, oLog);
			var sMessage = await Service[sMethod]({}).then(function () {
				return "resolved";
			}, function (oError) {
				return oError.error.message;
			});
			assert.strictEqual(sMessage, "Plant locked");
			assert.ok(oLog.deleted, "failed entity is discarded, so it is not posted again");
		});
	});
});
