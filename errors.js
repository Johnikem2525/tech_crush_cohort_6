// syntax error
// let add = (5 + 3
//     console.log (add)

// //reference error
// console.log (subtract)

// // type errror
// let age = 25
// console.log(age.toUpperCase())

//try and catch
try{
    //code that might fail goes here
    let result = 10 / 0
    console.log (result)
    undefinedFunction() // this will cause an error!
    console.log ("anything") //  this line will not run because of refeence error
} catch (error){
    // this runs only if something goes wrong
    console.log ("an error occurred: " + error.name , error.message)
}
console.log ("the program continues here")

try{
let age = 25
console.log (age.length())
 } catch(error){
console.log ("an eeror occured " + error.message)
    }

    function loadUserData (userId){
        console.log ("starting to load data...")
        try{
            if (!userId.startsWith("BAD")){
                throw new Error("User ID must start with BAD")
            }
            console.log ("Data loaded for user: " + userId)
        } catch (error){
            console.log ("failed: " + error.message)
        } finally {
            console.log ("loading complete. closing connection.") // ALWAYS RUNS
        }
    }


loadUserData ("BAD 1234")
loadUserData ("GOOD 1234")