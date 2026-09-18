const ReadStudentInfo = async (filePath) => {
    const response = await fetch(filePath);
    try {
        if (response.ok) {
            const studentData = await response.json();
            const list = document.createElement("ol");
            const studentWClass = studentData.wclass;

            for (const stud of studentWClass) {
                const student = stud.student;
                const studentAttr = student["@attributes"];
                
                const itm = document.createElement("li");

                // here I use document.createTextNode to create interpolation of strings
                itm.appendChild(document.createTextNode(`${studentAttr.id} `));

                const boldText = document.createElement("b");
                boldText.textContent = `${student.name}`;
                itm.appendChild(boldText)
                
                itm.appendChild(document.createTextNode(` has skills `));

                const italicText = document.createElement("em");
                italicText.textContent = `${student.skill}`;
                itm.appendChild(italicText);
                
                list.appendChild(itm);
            }

            let studentInfo = document.querySelector(".student-info");
            studentInfo.appendChild(list);

        }
        else {
            const errData = await response.json();
            alert(`ERROR: ${errData.status}`);
            console.log(`ERROR: ${errData.message} --> ${response.status}`);
        }
    }
    catch (error){
        console.log(`ERROR: ${error.message}`)
        alert(`ERROR: ${error.message}`);
    }
}

ReadStudentInfo("lib/students.json");