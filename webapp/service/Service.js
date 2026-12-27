<<<<<<< HEAD
sap.ui.define([
	"sap/ui/core/Messaging"
], function (Messaging) {
	"use strict";
	var _oController = null;
	var _oService = null;
	_oService = {
		init: function (oBaseController) {
			_oController = oBaseController;
		},

		postProcessCreateDeepEntity: function (oDeepEntityData) {
			return this._createDeepEntity(oDeepEntityData);
		},
		queryProcessDeepEntity: function (aFilteroDeepEntityData) {
			return this._createDeepEntity(aFilteroDeepEntityData);
		},
		/**
		 * Creates the deep entity. Rejects with {error: {message}} if the backend refuses it.
		 * created() alone is not enough: after a failed POST the V4 model keeps the entity for a
		 * retry and leaves that promise pending, so the failure is taken from "createCompleted".
		 */
		_createDeepEntity: function (oDeepEntityData) {
			return new Promise((resolve, reject) => {
				const oModel = _oController.getOwnerComponent().getModel("mainService");
				const oListBinding = oModel.bindList("/xRB1MxSD_C_DYNTAB");
				const oMessageModel = Messaging.getMessageModel();
				const aOldMessages = oMessageModel.getData().slice();
				const fnReject = (sMessage) => reject({ error: { message: sMessage || "" } });
				let oContext = null;

				oListBinding.attachCreateCompleted((oEvent) => {
					if (oEvent.getParameter("success") || oEvent.getParameter("context") !== oContext) {
						return;
					}
					const aNewMessages = oMessageModel.getData().filter(oMessage => !aOldMessages.includes(oMessage));
					fnReject(aNewMessages.map(oMessage => oMessage.getMessage()).join("\n"));
					Messaging.removeMessages(aNewMessages);
					// Discard the entity, so that the POST is never repeated
					oContext.delete().catch(() => { /* already gone */ });
				});
				// bSkipRefresh = true: the result is in the POST response, a refresh would overwrite it
				oContext = oListBinding.create(oDeepEntityData, true);
				oContext.created().then(
					() => resolve(oContext.getObject()),
					(oError) => fnReject(oError && oError.message)
				);
			});
		},
		getVendorSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_VENDOR",                              //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                    //vFilters - Dynamic Filters 
					// {                                         //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
			   oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})		
			});
		},
		getPlantSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_PLANT",                         //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                    //vFilters - Dynamic Filters 
					 //{                                           //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				 oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				}) 	
			});
		},
		getShippingPointSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_SHIPPOINT",                              //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter ,                                      //vFilters - Dynamic Filters 
					// {                                           //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
			});
		},
		getPONoSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};	
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_PURCORD",                              //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                     //vFilters - Dynamic Filters 
					// {                                           //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})	
			});
		},
		getWareHNoSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_WAREHNO",                              //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                       //vFilters - Dynamic Filters 
					// {                                           //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
			   oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})	
			});
		},
		getStorTypSet: function (aFilter) {		
			//debugger;	
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//debugger;
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_STORTYP",                      //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter ,                                   //vFilters - Dynamic Filters 
					// {                                        //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}

				);
				//Fetching a List of Entities:
				let iSkip = 0;
				let iTop = 100
				oListBinding.requestContexts(iSkip, iTop).then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					_oData.oData = oData;
					//Handle success
					//resolve(oData);
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
				});
		},
		getStorBinSet: function (aFilter) {		
			//debugger;	
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//debugger;
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_STORBIN",                      //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                     //vFilters - Dynamic Filters 
					// {                                        //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
			});
		},
		getAssePrdSet: function (aFilter) {		
			//debugger;	
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//debugger;
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_ASSEPRD",                       //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                     //vFilters - Dynamic Filters 
					// {                                        //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
			});
		},
		getCompoSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_COMPO",                         //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                    //vFilters - Dynamic Filters 
					// {                                       //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
			});
		},		
		oDataCreate: function (oModel, sPath, oDeepEntityData) {
			//oModel.create(sPath, oData, oSettings);
			//var oModel = this.getView().getModel(); // Assuming your OData V4 model is named 'oModel'
			var oListBinding = oModel.bindList(sPath); // Binding to the parent entity set

			var oContext = oListBinding.create(oDeepEntityData, {
				// Optional: specify a groupId for batch processing
				// groupId: "myChangeSet"
			});
		   oContext.created().then(function() {
				// Success: Entity created successfully in the backend
				//sap.m.MessageToast.show("Deep entity created successfully!");
				 let oData = oContext.getObject();	
				 resolve(oData);
			}).catch(function(oError) {
				// Error: Handle creation failure
				//sap.m.MessageBox.error("Error creating deep entity: " + oError.message);
				 reject(oError);
			});
		},
		showLocalErrorMessage: function (oError, fnError) {

			this.showMessageBox( fnError);
		},
		showMessageBox: function ( fnError) {
			sap.m.MessageBox.show(fnError, {
				icon: sap.m.MessageBox.Icon.ERROR,
				title: "Error"
			}); 
		}
		
	}

	return _oService;

=======
sap.ui.define([
], function () {
	"use strict";
	var _oController = null;
	var _oService = null;
	_oService = {
		init: function (oBaseController) {
			_oController = oBaseController;
		},

		postProcessCreateDeepEntity :function(oDeepEntityData)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var sPath = "/xRB1MxSD_C_DYNTAB";
				var oListBinding = oModel.bindList(sPath); // Binding to the parent entity set
				var oContext = oListBinding.create(oDeepEntityData, {
					// Optional: specify a groupId for batch processing
					// groupId: "myChangeSet"
				});
				oContext.created().then(function() {
					// Success: Entity created successfully in the backend
					//sap.m.MessageToast.show("Deep entity created successfully!");
					 let oData = oContext.getObject();	
					resolve(oData);
				}).catch(function(oError) {
					// Error: Handle creation failure
					reject(oError);
					//sap.m.MessageBox.error("Error creating deep entity: " + oError.message);
				});
			});
		},
		queryProcessDeepEntity :function(aFilteroDeepEntityData)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var sPath = "/xRB1MxSD_C_DYNTAB";
				var oListBinding = oModel.bindList(sPath); // Binding to the parent entity set
				var oContext = oListBinding.create(aFilteroDeepEntityData, {
					// Optional: specify a groupId for batch processing
					// groupId: "myChangeSet"
				});
				oContext.created().then(function() {
					// Success: Entity created successfully in the backend
					//sap.m.MessageToast.show("Deep entity created successfully!");
					 let oData = oContext.getObject();	
					resolve(oData);
				}).catch(function(oError) {
					// Error: Handle creation failure
					reject(oError);
					//sap.m.MessageBox.error("Error creating deep entity: " + oError.message);
				});
			});
		},
		getVendorSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_VENDOR",                              //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                    //vFilters - Dynamic Filters 
					// {                                         //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
			   oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})		
			});
		},
		getPlantSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_PLANT",                         //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                    //vFilters - Dynamic Filters 
					 //{                                           //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				 oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				}) 	
			});
		},
		getShippingPointSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_SHIPPOINT",                              //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter ,                                      //vFilters - Dynamic Filters 
					// {                                           //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
			});
		},
		getPONoSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};	
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_PURCORD",                              //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                     //vFilters - Dynamic Filters 
					// {                                           //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})	
			});
		},
		getWareHNoSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_WAREHNO",                              //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                       //vFilters - Dynamic Filters 
					// {                                           //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
			   oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})	
			});
		},
		getStorTypSet: function (aFilter) {		
			//debugger;	
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//debugger;
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_STORTYP",                      //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter ,                                   //vFilters - Dynamic Filters 
					// {                                        //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}

				);
				//Fetching a List of Entities:
				let iSkip = 0;
				let iTop = 100
				oListBinding.requestContexts(iSkip, iTop).then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					_oData.oData = oData;
					//Handle success
					//resolve(oData);
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
				});
		},
		getStorBinSet: function (aFilter) {		
			//debugger;	
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//debugger;
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_STORBIN",                      //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                     //vFilters - Dynamic Filters 
					// {                                        //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
			});
		},
		getAssePrdSet: function (aFilter) {		
			//debugger;	
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//debugger;
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_ASSEPRD",                       //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                     //vFilters - Dynamic Filters 
					// {                                        //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
			});
		},
		getCompoSet :function(aFilter)
		{
			return new Promise((resolve, reject) => {
				let oModel = _oController.getOwnerComponent().getModel("mainService");
				var _oData = {
					oData: [],
					oCount:0
				};
				//ListBinding
				var oListBinding = oModel.bindList(
					"/xRB1MxSD_C_COMPO",                         //sPath
					null,                                       //oContext
					null,                                       //vSorters - Dynamic Sorters 
					aFilter,                                    //vFilters - Dynamic Filters 
					// {                                       //mParameters                   
					// 	"$expand": "navigationProperty",
					// 	"$select": "property1,property2"
					// }
					{
						"$count": true
					}
				);
				//Fetching a List of Entities:
				oListBinding.requestContexts().then((oListContext) => {
					let oData = oListContext.map(rowContext => rowContext.getObject());	
					//Handle success
					//resolve(oData);
					_oData.oData = oData;
					//debugger;
				})
				.catch((oError) => {
					//Handle error
					reject(oError);
					//debugger;
				});
				oListBinding. getHeaderContext().requestProperty("$count").then((oCount) =>{
					let _oCount = oCount;
					_oData.oCount = _oCount;
					resolve(_oData);
				})
			});
		},		
		oDataCreate: function (oModel, sPath, oDeepEntityData) {
			//oModel.create(sPath, oData, oSettings);
			//var oModel = this.getView().getModel(); // Assuming your OData V4 model is named 'oModel'
			var oListBinding = oModel.bindList(sPath); // Binding to the parent entity set

			var oContext = oListBinding.create(oDeepEntityData, {
				// Optional: specify a groupId for batch processing
				// groupId: "myChangeSet"
			});
		   oContext.created().then(function() {
				// Success: Entity created successfully in the backend
				//sap.m.MessageToast.show("Deep entity created successfully!");
				 let oData = oContext.getObject();	
				 resolve(oData);
			}).catch(function(oError) {
				// Error: Handle creation failure
				//sap.m.MessageBox.error("Error creating deep entity: " + oError.message);
				 reject(oError);
			});
		},
		showLocalErrorMessage: function (oError, fnError) {

			this.showMessageBox( fnError);
		},
		showMessageBox: function ( fnError) {
			sap.m.MessageBox.show(fnError, {
				icon: sap.m.MessageBox.Icon.ERROR,
				title: "Error"
			}); 
		}
		
	}

	return _oService;

>>>>>>> a18df50 (first 1 commit)
});