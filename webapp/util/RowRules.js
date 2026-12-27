sap.ui.define([
	"./Formatter"
], function (Formatter) {
	"use strict";

	/**
	 * Filters and sorts the rows of the results table.
	 * A group is an assembly row, its sub header row and its component rows, and it always stays together.
	 * The row objects are returned as they are, never copied, so quantities typed by the user survive.
	 */
	function toGroups(aRows) {
		const aGroups = [];
		aRows.forEach(function (oRow) {
			if (oRow.IsMain === true) {
				aGroups.push({ main: oRow, header: [], items: [] });
			} else if (aGroups.length > 0) {
				aGroups[aGroups.length - 1][oRow.RootId === 99 ? "header" : "items"].push(oRow);
			}
		});
		return aGroups;
	}

	function toText(vValue) {
		return String(vValue === undefined || vValue === null ? "" : vValue).trim().toLowerCase();
	}

	function matches(oRow, oFilter) {
		const sValue = toText(oRow[oFilter.key]);
		const aValues = (oFilter.values || []).map(toText);
		const sLow = toText(oFilter.value1);
		const sHigh = toText(oFilter.value2);
		const fnNumber = Formatter.parseQuantity;

		if (oFilter.operator === "BT") {
			return (!sLow || fnNumber(sValue) >= fnNumber(sLow)) && (!sHigh || fnNumber(sValue) <= fnNumber(sHigh));
		}
		if (aValues.length === 0 && sLow) {
			aValues.push(sLow);
		}
		return aValues.length === 0 || aValues.some(function (sCompare) {
			switch (oFilter.operator) {
				case "Contains": return sValue.includes(sCompare);
				case "GT": return fnNumber(sValue) > fnNumber(sCompare);
				case "LT": return fnNumber(sValue) < fnNumber(sCompare);
				default: return sValue === sCompare;
			}
		});
	}

	function getComparator(oSorter) {
		const iDirection = String(oSorter.descending) === "true" ? -1 : 1;
		return function (oLeft, oRight) {
			const sLeft = toText(oLeft[oSorter.key]);
			const sRight = toText(oRight[oSorter.key]);
			const fLeft = Formatter.parseQuantity(sLeft);
			const fRight = Formatter.parseQuantity(sRight);

			if (!isNaN(fLeft) && !isNaN(fRight)) { return iDirection * (fLeft - fRight); }
			// Numbers before texts, in both directions
			if (!isNaN(fLeft)) { return -1; }
			if (!isNaN(fRight)) { return 1; }
			if (sLeft === sRight) { return 0; }
			return iDirection * (sLeft < sRight ? -1 : 1);
		};
	}

	return {
		/**
		 * @param {object[]} aRows all rows, in the order of the backend
		 * @param {object[]} [aFilters] an assembly stays if it, or one of its components, matches all of them
		 * @param {object[]} [aSorters] the first one has the highest priority
		 * @returns {object[]} a new array with the same row objects
		 */
		apply: function (aRows, aFilters, aSorters) {
			const aComparators = (aSorters || []).map(getComparator);
			const fnCompare = function (oLeft, oRight) {
				return aComparators.reduce(function (iResult, fnNext) {
					return iResult || fnNext(oLeft, oRight);
				}, 0);
			};
			const fnMatchesAll = function (oRow) {
				return (aFilters || []).every(function (oFilter) { return matches(oRow, oFilter); });
			};

			return toGroups(aRows)
				.filter(function (oGroup) { return [oGroup.main].concat(oGroup.items).some(fnMatchesAll); })
				.sort(function (oLeft, oRight) { return fnCompare(oLeft.main, oRight.main); })
				.reduce(function (aResult, oGroup) {
					// Not concat: the rows are arrays with named fields, and concat would flatten them
					aResult.push(oGroup.main, ...oGroup.header, ...oGroup.items.sort(fnCompare));
					return aResult;
				}, []);
		}
	};
});
