const express = require("express");
const multer = require("multer");
const uploadFile = require("./services/storage.service");
const postModel = require("./models/post.model");

const app = express();

//Adding middlewares
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

//We will create two apis first "/create_a_post", which wwill create a post by taking two keys as its payload {image and caption}.
//Actual image file will be uploaded to imagekit cloudplatform which will in return give us an url to access the image.
//After getting the url, the url along with caption it  will be stored in the mongodb database.
//There will be second api to fetch the created post "get_all_posts".

app.post("/create_a_post", upload.single("image"), async (req, res) => {
  const result = await uploadFile(req.file);

  const post = await postModel.create({
    image: result.url,
    caption: req.body.caption,
  });

  return res.status(201).json({
    message: "Post created successfully...",
    post,
  });
});

app.get("/get_all_posts", async (req, res) => {
  const post = await postModel.find();
  return res.status(200).json({
    message: "Post created successfully",
    post,
  });
});

module.exports = app;
