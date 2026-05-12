const AffirmationModel =
  require("../models/affirmationModel");

exports.getAffirmations =
async (req, res) => {

  try {

    const affirmations =
      await AffirmationModel.getByUser(
        req.user.id
      );

    res.json(affirmations);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

exports.createAffirmation =
async (req, res) => {

  try {

    const {
      text,
      mood
    } = req.body;

    const affirmation =
      await AffirmationModel.create({
        text,
        mood,
        userId: req.user.id,
        createdAt: new Date()
      });

    res.status(201).json(
      affirmation
    );

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

exports.updateAffirmation =
async (req, res) => {

  try {

    const {
      text,
      mood
    } = req.body;

    const updated =
      await AffirmationModel.update(
        req.params.id,
        {
          text,
          mood,
          userId: req.user.id
        }
      );

    res.json(updated);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

exports.deleteAffirmation =
async (req, res) => {

  try {

    await AffirmationModel.delete(
      req.params.id
    );

    res.json({
      message:
        "Deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};