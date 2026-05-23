import axios from 'axios';

const baseURL = "http://localhost:3000/api/responses/";

const handleError = fn => (...params) =>
    fn(...params).catch(error => {
    console.log(error);
});

export const api = {
    getResponses: handleError(async id => {
    const res = await axios.get(baseURL + id);
    return res.data;
}),
    getAll: handleError(async () => {
    const res = await axios.get(baseURL);
    return res.data;
}),
    delete: handleError(async id => {
    const res = await axios.delete(baseURL + id);
    return res.data;
}),
    create: handleError(async payload => {
    const res = await axios.post(baseURL, payload);
    return res.data;
}),
    update: handleError(async payload => {
    const res = await axios.put(baseURL + payload._id, payload);
    return res.data;
})
};