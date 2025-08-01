define([
  'vb/action/actionChain',
  'vb/action/actions',
  'vb/action/actionUtils',
], (
  ActionChain,
  Actions,
  ActionUtils
) => {
  'use strict';

  class employeeTableBeforeRowEditEndChain extends ActionChain {

    /**
     * @param {Object} context
     * @param {Object} params
     * @param {any} params.cancelEdit 
     * @param {any} params.rowKey 
     * @param {number} params.rowIndex 
     * @param {any} params.rowData 
     * @param {updateEmployeesRequest} params.currentRowBuffer 
     * @param {any} params.event 
     */
    async run(context, { cancelEdit, rowKey, rowIndex, rowData, currentRowBuffer, event }) {
      const { $page, $flow, $application, $constants, $variables } = context;

      if (cancelEdit === false) {
        const updateItem = await $page.variables.fetchedEmpDataBDP.instance.updateItem({ metadata: { key: rowKey}, data: currentRowBuffer});
      }
    }
  }

  return employeeTableBeforeRowEditEndChain;
});
