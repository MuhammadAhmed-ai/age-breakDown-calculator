function showAgeDetails(){

    // // console.log("this is my number")
    // var Name = document.getElementById("Name")
    // var rollNumber = document.getElementById("rollNumber")
    // var Age = document.getElementById("Age")

    // console.log("Name:",Name.value)  //first method

    // // ------------2nd method---------------
    // var Name = document.getElementById("Name").value
    //  console.log("Name: " + Name)       //2nd method


    //                   i Have use 2nd method 
    //  --------------------------------------

      var Name = document.getElementById("Name").value
    var rollNumber = document.getElementById("rollNumber").value
    var Age = document.getElementById("Age").value

      if(Name === "" || rollNumber === ""  || Age === ""){
        alert("please fill out all fields")
        return;
       } 

    console.log("Name: " + Name) 
    console.log("roll Number: " + rollNumber) 
    console.log("Age: " + Age)
    
    
    let Months = Age * 12   //16 * 12 = 192 months
    let Days = Age * 365  // 16 * 365 = 5840 days
    let hours = Days * 24   // 5840 * 24  = 140160 hours
    let minutes = hours * 60  // 140160 * 60 =8,409,600 Minutes 

    console.log("Months:" + Months)
    console.log("Days:" + Days)
    console.log("Hours:" + hours)
    console.log("Minutes:" + minutes)
}