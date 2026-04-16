const getAccountDetails = async (req, res, next) => {
  try {
    // Dummy account payload for the protected banking route.
    res.status(200).json({
      message: "Account details fetched successfully",
      account: {
        accountHolder: req.user.name,
        accountNumber: "123456789012",
        accountType: "Savings",
        currency: "INR",
        balance: 25000.75,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAccountDetails,
};
