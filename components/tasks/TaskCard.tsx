// import React from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Task } from "@/lib/types";
// import { getPriorityColor } from "@/services/TaskService";

// interface TaskCardProps {
//   task: Task;
//   onSelect: (task: Task) => void;
// }

// export default function TaskCard({ task, onSelect }: TaskCardProps) {
//   const priorityColor = getPriorityColor(task.priority);

//   return (
//     <Card
//       key={task.id}
//       className="p-2 shadow-lg bg-white/60 backdrop-blur-md border-0"
//       onClick={() => onSelect(task)}
//     >
//       <CardHeader>
//         <div className="flex items-start justify-between gap-4">
//           <CardTitle className="line-clamp-2 flex-1 text-lg">{task.originalTask}</CardTitle>
//           <Badge className={`${priorityColor} border-0 text-white`}>{task.priority}</Badge>
//         </div>
//       </CardHeader>
//       <CardContent>
//         <div className="text-muted-foreground flex items-center gap-4 text-sm">
//           <span>{task.groups?.name || "Unknown Group"}</span>
//           <span>•</span>
//           <span>{task.status}</span>
//           {task.profiles && (
//             <>
//               <span>•</span>
//               <span>Assigned: {task.profiles.name}</span>
//             </>
//           )}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"; // 1. Import the Button
import { Task } from "@/lib/types";
import { getPriorityColor } from "@/services/TaskService";

interface TaskCardProps {
  task: Task;
  onSelect: (task: Task) => void;
}

export default function TaskCard({ task, onSelect }: TaskCardProps) {
  const priorityColor = getPriorityColor(task.priority);

  return (
    <Card
      key={task.id}
      className="p-2 shadow-lg bg-white/60 backdrop-blur-md border-0"
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="line-clamp-2 flex-1 text-lg">{task.originalTask}</CardTitle>
          <Badge className={`${priorityColor} border-0 text-white`}>{task.priority}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex justify-between">
        <div className="text-muted-foreground flex items-center gap-4 text-sm mb-4">
          <span>{task.groups?.name || "Unknown Group"}</span>
          <span>•</span>
          <span>{task.status}</span>
          {task.profiles && (
            <>
              <span>•</span>
              <span>Assigned: {task.profiles.name}</span>
            </>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          className="max-w-1/2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-fuchsia-500 text-white transition-all hover:opacity-90 border-none" 
          onClick={() => onSelect(task)}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
