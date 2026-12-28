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

	// Calls the method on the prototype, without a view
	function call(sMethod) {
		return Controller.prototype[sMethod].apply(Controller.prototype, Array.prototype.slice.call(arguments, 1));
	}

	function getTexts(aTokens) {
		return aTokens.map(function (oToken) { return oToken.getText(); });
	}

	function getSelection(aTokens) {
		return call("fnGetFilterTokens", { getTokens: function () { return aTokens; } }).map(function (oRow) {
			return oRow.Optio + " " + oRow.Low;
		});
	}

	QUnit.test("Typed values are shown and sent as a pattern", function (assert) {
		var aTokens = ["14483", "10*", " f00b.v02.859 "].map(function (sText) {
			return call("fnCreateFilterToken", "VendorID", { text: sText });
		});
		assert.deepEqual(getTexts(aTokens), ["*14483*", "10*", "*F00B.V02.859*"]);
		assert.deepEqual(getSelection(aTokens), ["CP *14483*", "CP 10*", "CP *F00B.V02.859*"]);
	});

	QUnit.test("Saved views are restored as a pattern, also those saved with an exact value", function (assert) {
		var aRestored;
		call("fnSetDefaultArrayTokenValues", [
			{ Optio: "EQ", Low: "14483", High: "" }, { Optio: "CP", Low: "*200*", High: "" }
		], { setTokens: function (a) { aRestored = a; } });
		assert.deepEqual(getTexts(aRestored), ["*14483*", "*200*"]);
		assert.deepEqual(getSelection(aRestored), ["CP *14483*", "CP *200*"]);
	});

	QUnit.test("A value from the launchpad becomes a pattern", function (assert) {
		var aTokens;
		call("fnSetDefaultTokenValue", "14483", { setTokens: function (a) { aTokens = a; } });
		assert.deepEqual(getTexts(aTokens), ["*14483*"]);
		assert.deepEqual(getSelection(aTokens), ["CP *14483*"]);
	});

});
