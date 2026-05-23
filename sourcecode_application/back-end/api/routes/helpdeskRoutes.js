'use strict';

module.exports = (app) => {
    const helpdeskController = require('../controllers/helpdeskController');


    app.route('/api/responses')
        .get(helpdeskController.list_all)
        .post(helpdeskController.create_a_response);

    app.route('/api/responses/:responseId')
        .get(helpdeskController.read_a_response)
        .put(helpdeskController.update_a_response)
        .delete(helpdeskController.delete_a_response);
};