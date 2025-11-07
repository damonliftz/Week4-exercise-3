let globalCount = 0;

function demonstratLocalScope(){
    let localCount = 10; 
        console.log("Local count inside demonstrateLocalScope:", localCount);
        console.log("Global count inside demonstrateLocalScope:", globalCount);
        
}
function modifyBothCounts(){
     globalCount += 1; 
     let localCount = 20; 
     console.log("Modified globalCount:", globalCount);
     console.log("Modified localCount:", localCount);

}
function Student(name, age, course) {
  this.name = name;
  this.age = age;
  this.course = course;
  this.introduce = function () {
    console.log(`Hi, I'm ${this.name}, studying ${this.course}.`);
  };
}
const studentA = new Student("Aiden", 22, "Cybersecurity");
const studentB = new Student("Qaasim", 19, "Software development");
const studentC = new Student("Mujaid", 20, "Graphic Design");
const studentD = new Student("Imtiyaaz", 19, "Web Design");
const studentE = new Student("Storm", 19, "Robotics");
const studentF = new Student("Natheefah", 19, "Software Development");

const projectDetails = {
  title: "Project",
  owner: {
    name: "Aiden",
    role: "Cyber Protection",
        contact: {
        email: "aidendamon16@gmail.com",
        github: "github.com/damonliftz"
        }
    }
}

demonstratLocalScope();
modifyBothCounts();
studentA.introduce();
studentB.introduce();
studentC.introduce();
studentD.introduce();
studentE.introduce();
studentF.introduce();
console.log("Project Details:", projectDetails);