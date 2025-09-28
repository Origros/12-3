
const studentsGrades = [
    ["אליס כהן", 85, 92, 78, 88],
    ["בוב לוי", 76, 84, 90, 82],
    ["צרלי דוד", 94, 88, 85, 91],
    ["דנה רוזן", 82, 76, 92, 89],
    ["איתן מור", 88, 91, 87, 85],
    ["פרידה יוסף", 90, 85, 88, 93],
    ["גיל אברהם", 79, 87, 84, 86],
    ["הדס שמיר", 92, 89, 91, 88]
];


const tableBody = document.getElementById('tableBody');
const calculateBtn = document.getElementById('calculateAverageBtn');
const averageResult = document.getElementById('averageResult');


function displayTable() {
 
    tableBody.innerHTML = '';
    

    studentsGrades.forEach(student => {
        const row = document.createElement('tr');
        
        student.forEach((data, index) => {
            const cell = document.createElement('td');
            cell.textContent = data;
            

            if (index === 0) {
                cell.classList.add('student-name');
            }
            
            row.appendChild(cell);
        });
        
        tableBody.appendChild(row);
    });
}

function calculateColumnAverages() {
    const numColumns = studentsGrades[0].length - 1; 
    const averages = [];
    

    for (let col = 1; col <= numColumns; col++) {
        const columnSum = studentsGrades.reduce((sum, student) => {
            return sum + student[col];
        }, 0);
        
        const average = columnSum / studentsGrades.length;
        averages.push(Math.round(average * 100) / 100); 
    }
    
    return averages;
}


function displayAverages(averages) {

    let resultHTML = `
        <h3>ממוצעי הציונים לכל מבחן:</h3>
        <table class="average-table">
            <thead>
                <tr>
                    <th>מבחן 1</th>
                    <th>מבחן 2</th>
                    <th>מבחן 3</th>
                    <th>מבחן 4</th>
                </tr>
            </thead>
            <tbody>
                <tr>
    `;
    averages.forEach(avg => {
        resultHTML += `<td>${avg}</td>`;
    });
    
    resultHTML += `
                </tr>
            </tbody>
        </table>
    `;
    

    averageResult.innerHTML = resultHTML;
    averageResult.classList.remove('hidden');
}


function handleCalculateAverages() {

    const averages = calculateColumnAverages();
    

    displayAverages(averages);
    

    console.log('מערך הממוצעים החד-מימדי:', averages);
    

    calculateBtn.textContent = 'חשב ממוצעים שוב';
}


calculateBtn.addEventListener('click', handleCalculateAverages);


document.addEventListener('DOMContentLoaded', function() {
    displayTable();
});