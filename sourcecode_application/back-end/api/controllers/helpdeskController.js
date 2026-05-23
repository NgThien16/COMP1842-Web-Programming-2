const Helpdesk = require('../models/helpdeskModel');
// get all
exports.list_all = async (req, res) => {
    try {
        const responses = await Helpdesk.find({});
        res.json(responses);
    } catch (err) {
        res.status(500).send(err);
    }
};
exports.create_a_response = async (req, res) => {
    try {
        const newResponse = new Helpdesk(req.body);
        const savedResponse = await newResponse.save();
        res.json(savedResponse);
    } catch (err) {
        res.status(400).send(err);
    }
};
exports.read_a_response = async (req, res) => {
    try {
        const response = await Helpdesk.findById(req.params.responseId);
        if (!response) return res.status(404).json({ message: "Not found" });
        res.json(response);
    } catch (err) {
        res.status(500).send(err);
    }
};
exports.update_a_response = async (req, res) => {
    try {
        const updatedResponse = await Helpdesk.findOneAndUpdate(
            { _id: req.params.responseId },
            req.body,
            { returnDocument: 'after'} 
        );
        res.json(updatedResponse);
    } catch (err) {
        res.status(500).send(err);
    }
};
exports.delete_a_response = async (req, res) => {
    try {
        await Helpdesk.deleteOne({ _id: req.params.responseId });
        res.json({
            message: 'Delete response successfully',
            _id: req.params.responseId
        });
    } catch (err) {
        res.status(500).send(err);
    }
};