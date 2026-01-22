document.write("<h1> Objects in JS </h1>")
// key : value
var student = {name: 'Aditya', age: 15, place: 'Nepal', Mark:'70%' }

document.write("<br>" + student.name)

document.write("<h1> Array in JS </h1>")
var fruits =["mango","Orange","Grapes",]
document.write(fruits[0] + "<br>")
document.write(fruits[1] + "<br>" )
document.write(fruits[2] + "<br>" )

document.write(fruits +"<br>")
document.write(fruits.join('/'))
fruits.push('papaya')
document.write("<br>" + fruits)

fruits.pop() //always removes the last elements
fruits.pop()
document.write("<br>" +fruits)

document.write("<br>--------------------")
var fruits = [" Banana ", " orange ", " apple ", " mango ", " kiwi ", " lemon "," pineapple "];
document.write("<br>")

for(var i=0; i<7 ;i++){
    document.write(fruits[i])
}