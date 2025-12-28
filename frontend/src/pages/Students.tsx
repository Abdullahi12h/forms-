import { useEffect, useState } from 'react';
import { Search, Filter, Grid, List, Plus, Download, Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { NavLink } from 'react-router-dom';

export default function Students() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [students, setStudents] = useState<any[]>([]);
  const [isopen, Setisopen] = useState(false);

  // data post
  const [name, setname] = useState("");
  const [section, setsection] = useState("");
  const [parentName, setparentName] = useState("");
  const [phoneParent, setphoneParent] = useState("");
    const [selectedClass, setSelectedClass] = useState("all");


  // Post data
  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    axios.post("http://localhost:5100/create/student", {
      name: name,
      sections: section,
      parentName: parentName,
      phoneparent: phoneParent
    }).then((res) => {
      toast.success("student Added!");
      Setisopen(false)
      handleRead();
    }).catch((err) => {
    if (err.response && err.response.status === 401) {
      toast.error(err.response.data.message); // soo bandhig error backend
    } else {
      toast.error("Something went wrong!");
    }})
  }

  // read all data
  function handleRead() {
    axios.get("http://localhost:5100/read/student").then((res) => {
      setStudents(res.data);
    });
  }

  useEffect(() => {
    handleRead();
  }, []);
  // read single



  useEffect(() => {
    handleRead();
  }, []);

  // delete data

    function handleDelete(id){
      axios.delete(`http://localhost:5100/delete/student/${id}`).then(()=>{
         toast.success("succes  deleted!");
         handleRead()
      })
    }


    

  const filteredStudents = students.filter((student)=>{
    const seacrh= student.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.sections?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesClass = selectedClass === "all" || student.sections === selectedClass;
    return  seacrh && matchesClass
  })

  // Grid Card
  const StudentCard = ({ student }: { student: any }) => (
    <Card className="shadow-card hover:shadow-elevated transition-all duration-300 group cursor-pointer">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-white  border rounded-full flex items-center justify-center text-2xl group-hover:animate-bounce-gentle">
            {student.avatar || '👤'}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primaryColor transition-colors">
              {student.name}
            </h3>
            <div className="space-y-1 mt-1">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">{student.sections}</span>
              </p>
              <p className="text-sm text-muted-foreground">📞 {student.phoneparent}</p>
              <p className="text-sm text-muted-foreground">👨‍👩 {student.parentName}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // List Row
  const StudentRow = ({ student }: { student: any }) => (
    <div className="flex items-center p-4 bg-card rounded-lg shadow-card hover:shadow-elevated transition-all duration-200 group">
      <div className="w-10 h-10 bg-gradient-to-b from-primaryColor/25 via-white/30 to-primaryColor/50 rounded-full flex items-center justify-center text-xl mr-4 group-hover:animate-bounce-gentle">
        {student.avatar || '👤'}
      </div>
      <div className="flex-1 grid grid-cols-5 gap-4 items-center">
        <div>{student.name}</div>
        <div>{student.sections}</div>
        <div>{student.parentName}</div>
        <div>{student.phoneparent}</div>
        <div className="flex space-x-2">
          <Button onClick={()=>handleDelete(student._id)} size="sm" variant="outline" className="text-xs">delete</Button>
         <NavLink to={`/update/${student._id}`}> <Button  size="sm" variant="outline" className="text-xs">Edit</Button></NavLink>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-foreground">Students Management</h1>
          <p className="text-muted-foreground">Manage student profiles, enrollment, and information</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={() => Setisopen(!isopen)} className="bg-primaryColor hover:opacity-90">
            <Plus className="w-4 h-4 mr-2" /> Add Student
          </Button>
          
        </div>
      </div>

      {/* Add Student Form */}
      <div style={{ display: isopen === true ? "block" : "" }} className="hidden items-center justify-center min-h-screen absolute top-16 right-44 z-30 w-[30rem]">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader>
            <CardTitle className="text-center text-xl font-semibold">Add Student</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div>
                <Label htmlFor="name">Student Name</Label>
                <Input value={name} onChange={(e) => setname(e.target.value)} id="name" placeholder="Enter student name" />
              </div>
              <div>
                <Label htmlFor="class">Class / Section</Label>
                <Input value={section} onChange={(e) => setsection(e.target.value)} id="class" placeholder="Enter section" />
              </div>
              <div>
                <Label htmlFor="parentName">Parent Name</Label>
                <Input value={parentName} onChange={(e) => setparentName(e.target.value)} id="parentName" placeholder="Enter parent name" />
              </div>
              <div>
                <Label htmlFor="phoneParent">Parent Phone</Label>
                <Input value={phoneParent} onChange={(e) => setphoneParent(e.target.value)} id="phoneParent" type="number" placeholder="Enter parent phone" />
              </div>
              <Button onClick={handleCreate} type="button" className="w-full bg-gradient-primary hover:opacity-90">Save Student</Button>
              <Button onClick={() => Setisopen(false)} type="button" className="w-full bg-gradient-primary hover:opacity-90">Close</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search students by name, class, or roll number..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm"><Filter className="w-4 h-4 mr-2" /> 
                 <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="h-10 px-3 rounded-md border border-input bg-background text-sm"
        >
          <option value="all">All Classes</option>
          <option value="sectionA">sectionA </option>
          <option value="SectionB">SectionB </option>
          <option value="bse3">bse3 </option>
         
        </select>
              </Button>
              <div className="flex items-center bg-muted rounded-lg p-1">
                <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('grid')} className="px-3">
                  <Grid className="w-4 h-4" />
                </Button>
                <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="sm" onClick={() => setViewMode('list')} className="px-3">
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Grid/List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">Showing {filteredStudents.length} of {students.length} students</p>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map((student) => (
              <StudentCard key={student.id} student={student} />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {/* List Header */}
            <div className="hidden md:flex items-center p-4 bg-muted/30 rounded-lg text-sm font-medium text-muted-foreground">
              <div className="w-10 mr-4"></div>
              <div className="flex-1 grid grid-cols-5 gap-4">
                <div>Student</div>
                <div>Section</div>
                <div>Parent Name</div>
                <div>Parent_Phone</div>
                <div className='ml-10'>Actions</div>
              </div>
            </div>
            {/* List Items */}
            {filteredStudents.map((student) => (
              <StudentRow key={student.id} student={student} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
