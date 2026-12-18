const { Schema, model } = require("mongoose");
//createHmac (crypto) for hashing and randomBytes for secret
const { createHmac, randomBytes } = require("crypto"); 
const { createTokenForUser } = require("../services/auth");

const userSchema = new Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    //we'll do salt and pepper hash our pwd
    password: {
        type: String,
        required: true,
    },
    salt: {
        type: String,
        //required: true,
    },
    profileImageURL: {
        type: String,
        default: '/images/default.jpg',
    },
    role: {
        type: String,
        //mongoose will throw error if role's diff. from these 2
        enum: ["USER", "ADMIN"],
        default: "USER",
    },
}, 
{timestamps: true});

userSchema.pre('save', function(next) {
    //this represents user, we've to use this therefore no Arrow fnc.
    const user = this;

    if(!user.isModified("password")) return;

    //We'll crypt/ hash user pwd by crypto (builtin pkg in nodejs)
    const salt = randomBytes(16).toString(); //random String (key) for every user of 16 bytes
    const hashedPwd = createHmac('sha256', salt)
    .update(user.password)
    .digest("hex"); //give it to me in hex form
    //sha256 is algo of hashing, and secret key (salt) to use for hashing is we're generating from randomBytes
    
    this.salt = salt;
    this.password = hashedPwd;

    //next(); phle tha ye, ab automatically use
}); 

//virtual fnc named matchPwd to check pwd in signin
userSchema.static("matchPwdAndGenerateToken", async function(email, password) {
    const user = await this.findOne({ email });
    if(!user) throw new Error('User not found');

    const salt = user.salt;
    const hashedPwd = user.password;

    const userProvidedHash = createHmac("sha256", salt)
    .update(password)
    .digest("hex");

    if(hashedPwd !== userProvidedHash) throw new Error('Incorrect password');

    const token = createTokenForUser(user);
    return token;
});

const User = model('user', userSchema);

module.exports = User;