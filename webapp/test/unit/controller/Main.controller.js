<<<<<<< HEAD
/*global QUnit*/

sap.ui.define([
	"com/bosch/rb1m/sd/sdsubcontr/controller/Main.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Main Controller");

	QUnit.test("I should test the Main controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

	QUnit.module("Main filter tokens");

	function getSelection(aTokens) {
		return Controller.prototype.fnGetFilterTokens({ getTokens: function () { return aTokens; } }).map(function (oRow) {
			return oRow.Optio + " " + oRow.Low;
		});
	}

	QUnit.test("Exact values are sent as EQ, wildcards as CP", function (assert) {
		var fnToken = Controller.prototype.fnCreateFilterToken;
		assert.deepEqual(getSelection([
			fnToken("VendorID", { text: "100" }),
			fnToken("VendorID", { text: "10*" }),
			fnToken("CompoId", { text: " f00b.v02.859 " })
		]), ["EQ 100", "CP 10*", "EQ F00B.V02.859"]);
	});

	QUnit.test("A saved variant keeps exact values and wildcards", function (assert) {
		var aRestored;
		Controller.prototype.fnSetDefaultArrayTokenValues([
			{ Optio: "EQ", Low: "100", High: "" }, { Optio: "CP", Low: "*200*", High: "" }
		], { setTokens: function (a) { aRestored = a; } });
		assert.deepEqual(getSelection(aRestored), ["EQ 100", "CP *200*"]);
	});

});
=======
/*global QUnit*/

sap.ui.define([
	"com/bosch/rb1m/sd/sdsubcontr/controller/Main.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Main Controller");

	QUnit.test("I should test the Main controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
>>>>>>> a18df50 (first 1 commit)
