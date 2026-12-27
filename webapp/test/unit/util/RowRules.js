/*global QUnit*/

sap.ui.define([
	"com/bosch/rb1m/sd/sdsubcontr/util/RowRules",
	"com/bosch/rb1m/sd/sdsubcontr/util/Formatter"
], function (RowRules, Formatter) {
	"use strict";

	function getRows() {
		return [
			{ IsMain: true, RootId: "1", STOCK: "1,000", COMPONENT: "A" },
			{ IsMain: "IsMain", RootId: 99, STOCK: "Stock", COMPONENT: "Component" },
			{ IsMain: false, ParentId: "1", STOCK: "30", COMPONENT: "A1" },
			{ IsMain: false, ParentId: "1", STOCK: "4", COMPONENT: "A2" },
			{ IsMain: true, RootId: "2", STOCK: "200", COMPONENT: "B" },
			{ IsMain: "IsMain", RootId: 99, STOCK: "Stock", COMPONENT: "Component" },
			{ IsMain: false, ParentId: "2", STOCK: "7", COMPONENT: "B1" }
		].map(function (oRow) {
			// The controller builds its rows as arrays with named fields
			return Object.assign([], oRow);
		});
	}
	function getNames(aRows) {
		return aRows.map(function (oRow) { return oRow.COMPONENT; }).join(" ");
	}

	QUnit.module("RowRules");

	QUnit.test("Sorts by number and keeps each assembly together", function (assert) {
		var aRows = getRows();
		var aSorted = RowRules.apply(aRows, [], [{ key: "STOCK", descending: false }]);
		assert.strictEqual(getNames(aSorted), "B Component B1 A Component A2 A1");
		assert.strictEqual(getNames(aRows), "A Component A1 A2 B Component B1", "the original order is kept");
		assert.strictEqual(aSorted[0], aRows[4], "rows are not copied, so typed quantities survive");
	});

	QUnit.test("Sorts descending, and by a second field", function (assert) {
		assert.strictEqual(getNames(RowRules.apply(getRows(), [], [{ key: "STOCK", descending: true }])), "A Component A1 A2 B Component B1");
		assert.strictEqual(getNames(RowRules.apply(getRows(), [], [{ key: "UOM" }, { key: "COMPONENT", descending: true }])), "B Component B1 A Component A2 A1");
	});

	QUnit.test("Keeps the whole assembly if one component matches the filter", function (assert) {
		assert.strictEqual(getNames(RowRules.apply(getRows(), [{ key: "COMPONENT", operator: "EQ", values: ["b1"] }])), "B Component B1");
		assert.strictEqual(getNames(RowRules.apply(getRows(), [{ key: "STOCK", operator: "GT", values: ["900"] }])), "A Component A1 A2");
		assert.strictEqual(RowRules.apply(getRows(), [{ key: "STOCK", operator: "BT", value1: "", value2: "" }]).length, 7, "empty filter");
	});

	QUnit.module("Formatter quantities");

	QUnit.test("parseQuantity reads thousands separators", function (assert) {
		assert.strictEqual(Formatter.parseQuantity("1,000"), 1000);
		assert.strictEqual(Formatter.parseQuantity("1,234,567.5"), 1234567.5);
		assert.strictEqual(Formatter.parseQuantity("1.234,5"), 1234.5);
		assert.strictEqual(Formatter.parseQuantity(" 500 "), 500);
		assert.ok(isNaN(Formatter.parseQuantity("")), "empty");
	});
});
