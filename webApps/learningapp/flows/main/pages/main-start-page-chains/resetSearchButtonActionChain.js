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

  class resetSearchButtonActionChain extends ActionChain {

    /**
     * @param {Object} context
     */
    async run(context) {
      const { $page, $flow, $application, $constants, $variables } = context;

      await Actions.resetVariables(context, {
        variables: [
    '$variables.searchEmpId',
    '$variables.searchEmpName',
    '$variables.employeesListSDP',
    '$variables.employeesListSDP_empId',
    '$variables.departmentsListSDP',
    '$variables.searchDepartment',
    '$variables.currentEmployeeRowBuffer',
    '$variables.varFetchedEmpData',
  ],
      });
    }
  }

  return resetSearchButtonActionChain;
});
