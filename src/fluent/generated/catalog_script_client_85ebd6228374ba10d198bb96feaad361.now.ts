import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['85ebd6228374ba10d198bb96feaad361'],
    table: 'catalog_script_client',
    data: {
        active: 'true',
        applies_catalog: 'true',
        applies_extended: 'false',
        applies_req_item: 'true',
        applies_sc_task: 'true',
        applies_target_record: 'true',
        applies_to: 'item',
        cat_item: '7949d2d683f8b610d198bb96feaad363',
        global: 'true',
        isolate_script: 'true',
        name: 'Populate User',
        order: '100',
        script: `function onLoad() {
   var ga = new GlideAjax('CurrentUserUtils');
    ga.addParam('sysparm_name', 'getUserDetails');
    ga.getXMLAnswer(function(response) {
        var user = JSON.parse(response);
        g_form.setValue('received_for', user.sys_id);
        g_form.setValue('email', user.email);
    });
}`,
        sys_domain: 'global',
        sys_domain_path: '/',
        type: 'onLoad',
        ui_type: '10',
        va_supported: 'true',
    },
})
