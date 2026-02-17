function printName(name, cb1, cb2){
    console.log(name)
    cb1("Tiwari")
    cb2(20)
}

function printLastName(last){
    console.log(last)
}

function printAge(age){
    console.log(age+" Years old")
}

// printName("Bibek", printLastName, printAge)


function printMatrix(m1){
    a = m1.length
    b = m1[0].length

    for(let i = 0; i < a; i++){
        for(let j = 0; j < b; j++){
            console.log(m1[i][j]+" ")
        }
        console.log()
    }
}

function matrix_mul(m1, m2, cb){
    cb("The multiplied matrix comes out to be")

    a = m1.length
    b = m1[0].length
    d = m2[0].length

    for(let i = 0; i < a; i++){
        for(let j = 0; j < d; j++){
            sum = 0
            for(let k = 0; k < b; k++){
                sum = sum + m1[i][k] * m2[k][j]
            }
            console.log(sum+" ")
        }
        console.log()
    }
}

// m1 = [[1, 2], [3, 4]]
// printMatrix(m1)
// m2 = [[5, 6], [7, 8]]
// printMatrix(m2)

// matrix_mul(m1, m2, printLastName)


let radius = [1,2,5,8,9,4]


function c_circumference(r){
    return 2 * 3.14 * r
}

function c_area(r){
    return 3.14 * r * r
}

function c_diameter(r){
    return 2 * r
}

let area = []
let circumference = []
let diameter = []

for(let i = 0; i < radius.length; i++){
    area.push(c_area(radius[i]))
    circumference.push(c_circumference(radius[i]))
    diameter.push(c_diameter(radius[i]))
}
console.log("Radius:- "+ radius+"\n")
console.log("Area:- "+ area)
console.log("Circumference:- "+ circumference)
console.log("Diameter:- "+diameter)