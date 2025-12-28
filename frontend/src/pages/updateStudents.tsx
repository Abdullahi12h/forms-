import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ToastContainer, toast } from "react-toastify";


export default function UpdateStudents() {
    const [name, setname] = useState("");
      const [section, setsection] = useState("");
      const [parentName, setparentName] = useState("");
      const [phoneParent, setphoneParent] = useState("");


    const params=useParams()
    const navigate=useNavigate()
    function handleReadSingle() {
      axios.get(`http://localhost:5000/readSingle/student/${params.id}`).then((res) => {
        setname(res.data[0].name);
        setsection(res.data[0].sections);
        setparentName(res.data[0].parentName);
        setphoneParent(res.data[0].phoneparent);
      });
    }
     useEffect(() => {
        handleReadSingle();
      }, []);

          // update students
function handleUpdate(e){
  e.preventDefault()
  axios.put(`http://localhost:5000/update/student/${params.id}`,{
    name,
    section,
    parentName,
    phoneParent
  }).then(()=>{
    toast.success("succes  Update!");
    navigate("/students")
  })
}
  return <div>
      <div  className=" items-center justify-center min-h-screen absolute top-16 right-44 z-30 w-[30rem]">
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
              <Button onClick={handleUpdate} type="button" className="w-full bg-gradient-primary hover:opacity-90">Save Student</Button>
              <Button  type="button" className="w-full bg-gradient-primary hover:opacity-90">Close</Button>
            </form>
          </CardContent>
        </Card>
      </div>
  </div>
}
