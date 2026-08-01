/////////////////////1
//EventLoop is ==>single thread الاول عن طريق run هو العقل المدبر الى بيحدد انهى الى يحصلو 
/////////////////////2
//LIBUV is backg help node.js formation a single work environment.==>run time inviroment
/////////////////////3
// const timeOpration[]settimeout, setinterval,setimediat
// const longOpration []fs,hash,encryption
// const OsOpration []server,request
//Event Loop executes it when the call stack is empty
/////////////////////4
//call stack=>هو المكان الذى ينفذ فيه تنفذ فنه الدوال
//Event Queue=>الى حين دورهاcallbacksيحتفظ بال
// Event Loop=>call stack الى Event Queueالتالى من call back عندما يفرغ ينتقل للcallstackيراقب 
///////////////////////5
//thread pool=> is a group of work thread executes tasks that take a long time.
//thread pool is 4 work thread is defult
////////////////////////6
///وينتظر انهاء العمليه ثم يطبعها /main thread /يرسل الى /bloding/فى حاله /Event Loop/انه يتعامل معه هن طريق 
//run Priority
//1-check if any settimeout, setinterval
//2-check if any os oprationor long opration
//3-break 
//4-set immdiate
//5-listen to any close event 
//6-process next tick
///////////////////////////////////////////////////////////////
const path = require("node:path")
const fs = require("node:fs")
const express = require("express")

const port = 3000
const app = express()
app.use(express.json())
app.post("/user", (req, res, next) => {
   
    fs.readFile(path.resolve("./user.json"), "utf8", (err, data) => {
        if (err) {
            res.json("is faild")

        } else {

            let user = JSON.parse(data)
            const { email, name, age } = req.body


            let chUser = user.find((item) => item.email == email)


            if (chUser) {
                res.status(409).json({ message: "email already exists" })
            } else {
                user.push({ email, name, age, id: user.length + 1 })
                
                fs.writeFile(path.resolve("./user.json"), (JSON.stringify(user)), (err) => {
                    if (err) return res.status(500).json({ message: "File write failed" });

                })
                res.status(201).json({ message: "done" })

            }
        }

    })
})
app.patch("/user/:id", (req, res, next) => {
    
    fs.readFile(path.resolve("./user.json"), "utf8", (err, data) => {
        if (err) {
            return res.json("not found")

        }


        data = JSON.parse(data)
        let index = data.findIndex((item) => item.id == req.params.id)
       

        if (index === -1) {
            return res.status(400).json({ message: "User Id not found" })
        }

        data[index] = { ...data[index], ...req.body }
        
        fs.writeFile(path.resolve("./user.json"), JSON.stringify(data), (err) => {
            if (err) return res.json("you filde")
        })
        res.status(200).json({ message: `user ${Object.keys(req.body).join(", ")} updata successfuly` })



    })

})
app.delete("/user{/:id}", (req, res, next) => {
    fs.readFile(path.resolve("./user.json"), "utf8", (err, data) => {
        if (err) {
            return res.json("not found")

        }
        data = JSON.parse(data)
        let index = data.findIndex((item) => item.id == req.params.id)
        

        if (index === -1) {
            return res.status(400).json({ message: "User Id not found" })
        }

        data.splice(index, 1)
        
        fs.writeFile(path.resolve("./user.json"), JSON.stringify(data), (err) => {
            if (err) return res.json("you filde")
        })
        res.status(200).json({ message: "user deleted successfully" })



    })

})
app.get("/user/getByName", (req, res, next) => {

    
    fs.readFile(path.resolve("./user.json"), "utf8", (err, data) => {
        if (err) {
            return res.json("not found")

        }
        data = JSON.parse(data)
        let acount = data.find((item) => item.name.toLowerCase() === req.query.name.toLowerCase())
        if (!acount) {
            return res.status(404).json({ message: "User not found" })
        }
        res.status(200).json({ data: acount })


    })




})
app.get("/user", (req, res, next) => {


    fs.readFile(path.resolve("./user.json"), "utf8", (err, data) => {
        if (err) {
            return res.json("not found")

        }
        data = JSON.parse(data)
        res.status(200).json({ message: "done", data: data })


    })




})
app.get("/user/filter", (req, res, next) => {

    

    fs.readFile(path.resolve("./user.json"), "utf8", (err, data) => {
        if (err) {
            return res.json("not found")

        }
        data = JSON.parse(data)
        usefilter = data.filter((item) => item.age > req.query.minage)
        

        if (!usefilter.length) {
            return res.status(401).json({ message: "no user found" })
        }
        res.status(200).json({ message: "done", data: usefilter })


    })




})
app.get("/user/:id", (req, res, next) => {

 

    fs.readFile(path.resolve("./user.json"), "utf8", (err, data) => {
        if (err) {
            return res.json("not found")

        }
        data = JSON.parse(data)
        usefilter = data.find((item) => item.id == req.params.id)
        

        if (!usefilter) {
            return res.status(401).json({ message: "no user found" })
        }
        res.status(200).json({ message: "done", data: usefilter })


    })




})





app.use((error, req, res, next) => {
    res.status(500).json({ message: error.message, error, stack: error.stack })
    console.log(error);

})




app.listen(port, () => {
    console.log(`hello as server ::${port}`);

})
