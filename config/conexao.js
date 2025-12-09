import mongoose from "mongoose";
//const url = "mongodb+srv://marcelosiedler:ifsul@ifsul.fify4.mongodb.net/"
const url = "mongodb+srv://mcollares79:colla45res@cluster0.n6kcgh5.mongodb.net/?appName=Cluster0"
const conexao = await mongoose.connect(url)

export default conexao

