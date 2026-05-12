const axios = require("axios");

const BASE_URL = "http://localhost:3000/users";

class UserModel {

  static async findByEmail(email) {
    const response = await axios.get(
      `${BASE_URL}?email=${email}`
    );

    return response.data[0];
  }

  static async create(userData) {
    const response = await axios.post(
      BASE_URL,
      userData
    );

    return response.data;
  }

}

module.exports = UserModel;