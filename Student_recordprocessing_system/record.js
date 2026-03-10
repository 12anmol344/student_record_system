const students={
    student1:{
        name:"Anmol",

        marks:{math: 85, science: 90, english: 78


        }
    },
    student2:{
        name:"Riya",

        marks:{math: 75, science: 80, english: 88}
    },
    student3:{


        name:"Arjun",
        marks:{math: 95, science: 89, english: 92}
    }
 
};

async function processStudent(student){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            try{
                if(!student.marks){
                    throw new Error("Marks not found for " + student.name);
                }
                let total=0;

                let count=0;
                for (let subject in student.marks){
                    total+=student.marks[subject];
                    count++;

                }


                const average=(total/count).toFixed(2);
                resolve({name: student.name, 

                    average: average
                });
            }catch(error){
                reject({
                    name: student.name,
                    message: error.message
                });
            }
        }, 2000);
    });
}

async function processAllStudents(){
    const results=[];
    for (let key in students){
        const student=students[key];

        console.log("Processing " + student.name);

        try{
            const result=await processStudent(student);
            results.push(result);
        
        }catch(error){
            console.error("Error processing " + error.name + ": " + error.message);
        }
    }
    console.log("\nFinal Results:");
    for (let result of results){
        let status=result.average>=80 ? "Passed" : "Failed";

        
        console.log(result.name + ": Average = " + result.average + " - " + status);
    }
}
processAllStudents();

