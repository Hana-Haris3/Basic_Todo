const express=require('express')
const app=express()
app.use(express.urlencoded())

app.get('/home',(req,res)=>{
    return res.sendFile(__dirname+'/html/home.html')
})
app.get('/',(req,res)=>{
    return res.sendFile(__dirname+'/html/home.html')
})

app.post('/todo',(req,res)=>{
    return res.sendFile(__dirname+'/html/todopage.html')
})
app.get('/todo',(req,res)=>{
    console.log(items)
    return res.sendFile(__dirname+'/html/todopage.html')
})
let items=[
    {
        id:1,
        text:'do laundry',
        completed:false
    },
    {
        id:2,
        text:'complete classes',
        completed:true
    }
]

app.post('/additems',(req,res)=>{
    items.push(
        {
            id:items.length+1,
            text:req.body.items,
            completed:false
        }
    )
    return res.redirect('/todo')
})
app.get('/addeditems',(req,res)=>{
    return res.json(items)
})
app.get('/delete',(req,res)=>{
    
    let id=req.query.id
    let ob=items.find((i)=>i.id==id)
    ob.completed=true
    return res.redirect('/todo')

})
app.use((req,res)=>{
    return res.sendFile(__dirname+'/html/404.html')
})
app.listen(3003,()=>{
    console.log('To Do Started!')
})