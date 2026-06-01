const User = require("../models/User");
const bcrypt = require("bcryptjs");
const auth = require("../auth");

module.exports.registerUser = (req, res) => {
    if (!req.body.email?.includes("@")) {
        return res.status(400).send({ error: "Email invalid" });
    } else if (!req.body.password || req.body.password.length < 8) {
        return res.status(400).send({
            error: "Password must be at least 8 characters",
        });
    } else {
        let newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: bcrypt.hashSync(req.body.password, 10),
        });

        return newUser
            .save()
            .then(() =>
                res.status(201).send({
                    message: "Registered successfully",
                }),
            )
            .catch((error) => auth.errorHandler(error, req, res));
    }
};

module.exports.loginUser = (req, res) => {
    if (req.body.email.includes("@")) {
        return User.findOne({ email: req.body.email })
            .then((result) => {
                if (result == null) {
                    return res.status(404).send({ error: "No Email Found" });
                } else {
                    const isPasswordCorrect = bcrypt.compareSync(
                        req.body.password,
                        result.password,
                    );

                    if (isPasswordCorrect) {
                        console.log(isPasswordCorrect);
                        return res
                            .status(200)
                            .send({ access: auth.createAccessToken(result) });
                    } else {
                        return res
                            .status(401)
                            .send({ error: "Email and password do not match" });
                    }
                }
            })
            .catch((error) => auth.errorHandler(error, req, res));
    } else {
        return res.status(400).send({ error: "Invalid Email" });
    }
};

module.exports.getProfile = (req, res) => {
    return User.findById(req.user.id)
        .select("-password")
        .then((user) => {
            if (user) {
                return res.status(200).send({
                    user,
                });
            } else {
                return res.status(404).send({ error: "User not found" });
            }
        })
        .catch((error) => auth.errorHandler(error, req, res));
};
