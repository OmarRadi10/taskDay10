const {loadStudents,saveStudents} = require("../../function");

const deleteStudent = (req, res) => {
    const studentId = req.params.id;
    if(!studentId){
        return res.json({ message: 'student ID is required' });
    }
    const students = [];
    loadStudents(students, './data/students.json');
    
    const getStudent= students.findIndex(student => student.id === studentId);
    if (getStudent === null || getStudent === undefined) {
        return res.json({ message: 'User not found' });
    }
    students.splice(getStudent, 1);
    saveStudents(students, './data/students.json');
    return res.render('view-students', { students, search: '' });
}

module.exports = { deleteStudent };