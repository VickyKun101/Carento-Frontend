'use client'

import AdminPageHeader from "@/components/admin/page-header"
import { use } from "effect/unstable/http/HttpRouter"
import { Plus } from "lucide-react"

export default function AdminCarsPage(){
   return (
     <div>
       <AdminPageHeader
         title="Managers Cars"
         subtitle="Add, remove, edit or update car details"
         action={()=>{}}
         actionText="Add Car"
       />
      
     </div>
   );
}