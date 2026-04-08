"use client"
import { useState } from "react"
import { ROLE_COLORS } from "@/lib/constants"
import { MOCK_ZONES } from "@/lib/mock-data"
import { MoreVertical, UserPlus, Trash2, Edit } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { Person, PersonRole } from "@/types"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"

export default function PeoplePage() {
  const { people, addPerson, updatePerson, deletePerson } = useAppStore()
  
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  
  const [activePerson, setActivePerson] = useState<Person | null>(null)
  
  // Form State
  const [name, setName] = useState("")
  const [role, setRole] = useState<PersonRole>("operator")
  const [zones, setZones] = useState<string>("all")
  
  const handleOpenAdd = () => {
    setName("")
    setRole("operator")
    setZones("all")
    setIsAddOpen(true)
  }

  const handleOpenEdit = (person: Person) => {
    setActivePerson(person)
    setName(person.name)
    setRole(person.role)
    setZones(person.allowedZones.join(", "))
    setIsEditOpen(true)
  }

  const handleSaveAdd = () => {
    if (!name) {
      toast.error("Name is required")
      return
    }
    const newPerson: Person = {
      id: `p-${Date.now()}`,
      name,
      role,
      allowedZones: zones.split(",").map(z => z.trim()).filter(Boolean),
      lastSeen: 'Never',
      createdAt: new Date().toISOString()
    }
    addPerson(newPerson)
    toast.success(`${name} added to personnel.`)
    setIsAddOpen(false)
  }

  const handleSaveEdit = () => {
    if (!activePerson) return
    if (!name) {
      toast.error("Name is required")
      return
    }
    
    updatePerson(activePerson.id, {
      name,
      role,
      allowedZones: zones.split(",").map(z => z.trim()).filter(Boolean)
    })
    
    toast.success(`Records for ${name} updated successfully.`)
    setIsEditOpen(false)
  }

  const handleDelete = (id: string, personName: string) => {
    if (confirm(`Are you sure you want to revoke access for ${personName}? This will delete their profile.`)) {
      deletePerson(id)
      toast.error(`${personName}'s access has been revoked.`)
      setIsEditOpen(false)
    }
  }

  const availableZonesText = MOCK_ZONES.map(z => z.name).join(", ")

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">Operators & Personnel</h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">Manage grid operators, technicians, and contractor clearances.</p>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <button className="px-3 sm:px-5 py-2 sm:py-2.5 bg-slate-50 text-slate-600 border border-slate-200 rounded-full text-xs sm:text-sm font-medium hover:bg-slate-100 transition-colors">
            Export Report
          </button>
          <button 
            onClick={handleOpenAdd}
            className="px-3 sm:px-5 py-2 sm:py-2.5 bg-primary text-white rounded-full text-xs sm:text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" /> Add Member
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {people.map(person => (
          <div key={person.id} className="glass-panel p-6 rounded-3xl relative group">
            <div className="absolute top-4 right-4 text-slate-300 hover:text-slate-600 cursor-pointer" onClick={() => handleOpenEdit(person)}>
              <Edit className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-5 mb-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black tracking-tighter shadow-sm border ${
                person.role === 'admin' ? 'bg-indigo-50 border-indigo-100 text-indigo-600' : 
                person.role === 'operator' ? 'bg-blue-50 border-blue-100 text-blue-600' :
                person.role === 'technician' ? 'bg-orange-50 border-orange-100 text-orange-600' :
                'bg-slate-50 border-slate-100 text-slate-600'
              }`}>
                {person.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg tracking-tight leading-none mb-1.5">{person.name}</h3>
                <span className={`text-[9px] uppercase tracking-[0.2em] font-black px-2.5 py-1 rounded-lg border shadow-sm ${ROLE_COLORS[person.role] || 'bg-slate-100 text-slate-700'}`}>
                  {person.role}
                </span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Access Zones</span>
                <span className="text-slate-800 font-medium truncate max-w-[120px]" title={person.allowedZones.join(", ")}>
                  {person.allowedZones.includes('all') ? 'All Zones' : `${person.allowedZones.length} Zones`}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Schedule</span>
                <span className="text-slate-800 font-medium">{person.accessStart ? `${person.accessStart} - ${person.accessEnd}` : 'Unrestricted'}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500">Last Seen</span>
                <span className="text-slate-800">{person.lastSeen}</span>
              </div>
            </div>
            
            <button 
              onClick={() => handleOpenEdit(person)}
              className="w-full mt-6 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Manage Details
            </button>
          </div>
        ))}
      </div>

      {/* Add Person Dialog */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Personnel</DialogTitle>
            <DialogDescription>
              Grant access to a new operator or contractor.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Role</Label>
              <Select value={role} onValueChange={(val: PersonRole) => setRole(val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="operator">Operator</SelectItem>
                  <SelectItem value="technician">Technician</SelectItem>
                  <SelectItem value="contractor">Contractor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="zones">Accessible Areas (comma separated)</Label>
              <Input
                id="zones"
                value={zones}
                onChange={(e) => setZones(e.target.value)}
                placeholder="e.g. Substation Alpha, Grid Control HQ"
              />
              <p className="text-[10px] text-slate-500 mt-1">Available: all, {availableZonesText}</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveAdd} className="bg-primary text-white hover:bg-primary/90">Add Member</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Person Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Manage Personnel Details</DialogTitle>
            <DialogDescription>
              Update access levels, roles, or revoke access for {activePerson?.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Full Name</Label>
              <Input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-role">Role</Label>
              <Select value={role} onValueChange={(val: PersonRole) => setRole(val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="operator">Operator</SelectItem>
                  <SelectItem value="technician">Technician</SelectItem>
                  <SelectItem value="contractor">Contractor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-zones">Accessible Areas (comma separated)</Label>
              <Input
                id="edit-zones"
                value={zones}
                onChange={(e) => setZones(e.target.value)}
              />
              <p className="text-[10px] text-slate-500 mt-1">Available: all, {availableZonesText}</p>
            </div>
          </div>
          <DialogFooter className="flex justify-between sm:justify-between w-full">
            <Button 
              variant="destructive" 
              onClick={() => activePerson && handleDelete(activePerson.id, activePerson.name)}
              className="px-3"
            >
              <Trash2 className="w-4 h-4 mr-2" /> Revoke Access
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
              <Button onClick={handleSaveEdit} className="bg-primary hover:bg-primary/90 text-white">Save Changes</Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
