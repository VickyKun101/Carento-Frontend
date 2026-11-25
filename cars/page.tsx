
import { generate } from "effect/unstable/cli/Completions"
import { MigrationError } from "effect/unstable/sql/Migrator"
import {Plus} from "lucide-react"

export default function AdminCarsPage(){
    return(
        <div>
            <div className="flex items center justify between">
                <h1 className="font-bold">
                    Managers Cars
                </h1>
                <small>Add, remove, edit or update car details</small>
            </div>

            <button className="bg-green-500 py-4 px-3 rounded-md">
            </button>
        </div>
    )
}

// git add .
// git commit -m added shadcn ui
// git push
// npx drizzle-kit generate
// npx drizzle-kit push
// npx drizzle-kit studio

