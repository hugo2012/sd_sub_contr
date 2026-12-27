/*global QUnit*/

sap.ui.define([
	"com/bosch/rb1m/sd/sdsubcontr/util/Formatter"
], function (Formatter) {
	"use strict";

	QUnit.module("Formatter dates");

	QUnit.test("A typed date is sent as the same day in every time zone", function (assert) {
		var oDate = Formatter.fnFormatStringDateTime("20.11.2026");
		assert.strictEqual(oDate.getDate(), 20, "local day");
		assert.strictEqual(Formatter.formatOdataDateTimeZone(oDate), "2026-11-20T00:00:00.0000000Z");
	});

	QUnit.test("isDateValid accepts real dates only", function (assert) {
		assert.strictEqual(Formatter.isDateValid("29.02.2028"), true, "leap day");
		["31.02.2026", "29.02.2026", "20.13.2026", "2026-11-20", "1.1.2026", ""].forEach(function (sDate) {
			assert.strictEqual(Formatter.isDateValid(sDate), false, "'" + sDate + "'");
		});
	});
});
