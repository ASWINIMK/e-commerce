import requests from './httpservices';

const TaskServices = {
  getAllOffers: async (body) => {
    return requests.get(
      `/offer/get?${
        body?.buy ? `buy=${body.buy}&` : ""
      }${body?.get ? `get=${body.get}&` : ""}${
        body?.published ? `published=${body.published}&` : ""
      }${body?.valid ? `valid=${body.valid}&` : ""}`
    );
  },
  addOffer: async (body) => {
    return requests.post('/offer/add', body);
  },
  getOfferById: async (id) => {
  try {
    const res = await requests.get(`/offer/${id}`);
    return res?.data || res; 
  } catch (err) {
    throw err;
  }
},
  updateOffer: async (id, body) => {
    return requests.put(`/offer/update/${id}`, body);
  },
  deleteOffer: async (id) => {
    return requests.delete(`offer/delete/${id}`);
  },
  updatePublishStatus: async (id, body) => {
    return requests.put(`/offer/publish/${id}`, body);
  },
};

export default TaskServices;