const axios = require("axios");

const BASE_URL =
  "http://localhost:3000/affirmations";

class AffirmationModel {

  static async getByUser(userId) {
    const response = await axios.get(
      `${BASE_URL}?userId=${userId}`
    );

    return response.data;
  }

  static async create(data) {
    const response = await axios.post(
      BASE_URL,
      data
    );

    return response.data;
  }

  static async update(id, data) {
    const response = await axios.put(
      `${BASE_URL}/${id}`,
      data
    );

    return response.data;
  }

  static async delete(id) {
    await axios.delete(
      `${BASE_URL}/${id}`
    );
  }

}

module.exports = AffirmationModel;