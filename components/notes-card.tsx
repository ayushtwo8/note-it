import { Button } from "./ui/button";
import { DeleteIcon, Divide, EditIcon } from "lucide-react";

interface NotesCardProps {
  title: string;
  description?: string;
  updatedAt?: string;
  onDelete?: () => void;
  onEdit?: () => void;
  className?: string;
}

export default function NotesCard({
  title,
  description,
  updatedAt,
  onDelete,
  onEdit,
  className,
}: NotesCardProps) {
  return (
    <div className={`border p-4 rounded mb-4 ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold">{title}</h3>
        <div>
          <Button onClick={onEdit} variant="ghost" className=" rounded-full ">
            <EditIcon />
          </Button>

        { onEdit && 
        <div>
            
        </div>
            }
          <Button
            onClick={onDelete}
            variant="ghost"
            className="text-red-500 rounded-full "
          >
            <DeleteIcon />
          </Button>
        </div>
      </div>
      {description && <p className="text-gray-600">{description}</p>}
      <div className="border-b my-2"></div>
      {updatedAt && (
        <p className="text-sm text-gray-400">
          Updated at: {new Date(updatedAt).toLocaleString()}
        </p>
      )}
      <div className="mt-2 flex justify-end space-x-2"></div>
    </div>
  );
}
