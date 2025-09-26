import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const SettingsLink = () => {
  const navigate = useNavigate();

  return (
    <Button
      variant="ghost"
      size="sm"
      className="flex items-center gap-2 text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100"
      onClick={() => navigate("/settings")}
    >
      <Settings className="h-4 w-4" />
      <span className="text-sm font-medium">Configurazioni</span>
    </Button>
  );
};