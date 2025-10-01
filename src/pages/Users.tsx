import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Edit, Trash2, Plus, Trash } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface User {
  id: number;
  name: string;
  email: string;
}

const Users: React.FC = () => {
  const { t } = useApp();
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Hazem Elhelbawi", email: "hazem@example.com" },
    { id: 2, name: "Mohamed Elsayed", email: "Mohamed@example.com" },
    { id: 3, name: "Mostafa Gamal", email: "Mostafa@example.com" },
    { id: 4, name: "Osama Ahmed", email: "OsamaAhmed@example.com" },
  ]);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Alt+A for Add User
      if (e.altKey && e.key === "a") {
        e.preventDefault();
        handleAdd();
      }
      // Alt+D for Delete Selected
      if (e.altKey && e.key === "d" && selectedUsers.length > 0) {
        e.preventDefault();
        handleBulkDelete();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [selectedUsers]);

  const handleSelectAll = (checked: boolean) => {
    setSelectedUsers(checked ? users.map((u) => u.id) : []);
  };

  const handleSelectUser = (userId: number, checked: boolean) => {
    setSelectedUsers(
      checked
        ? [...selectedUsers, userId]
        : selectedUsers.filter((id) => id !== userId)
    );
  };

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({ name: "", email: "" });
    setIsDialogOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.email) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    if (editingUser) {
      setUsers(
        users.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u))
      );
      toast({
        title: "Success",
        description: "User updated successfully",
      });
    } else {
      const newUser: User = {
        id: Math.max(...users.map((u) => u.id), 0) + 1,
        ...formData,
      };
      setUsers([...users, newUser]);
      toast({
        title: "Success",
        description: "User added successfully",
      });
    }

    setIsDialogOpen(false);
  };

  const handleDelete = (userId: number) => {
    setUsers(users.filter((u) => u.id !== userId));
    toast({
      title: "Success",
      description: "User deleted successfully",
    });
  };

  const handleBulkDelete = () => {
    setUsers(users.filter((u) => !selectedUsers.includes(u.id)));
    setSelectedUsers([]);
    toast({
      title: "Success",
      description: `${selectedUsers.length} users deleted successfully`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-3xl font-bold text-foreground">{t("users")}</h1>

          <div className="flex gap-2">
            {selectedUsers.length > 0 && (
              <Button
                variant="destructive"
                onClick={handleBulkDelete}
                className="gap-2"
              >
                <Trash className="h-4 w-4" />
                {t("bulkDelete")} ({selectedUsers.length})
              </Button>
            )}
            <Button onClick={handleAdd} className="gap-2">
              <Plus className="h-4 w-4" />
              {t("addUser")} <span className="text-xs opacity-70">(Alt+A)</span>
            </Button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="p-4 text-left w-12">
                    <Checkbox
                      checked={selectedUsers.length === users.length}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                  <th className="p-4 text-left font-semibold text-foreground">
                    {t("name")}
                  </th>
                  <th className="p-4 text-left font-semibold text-foreground">
                    {t("email")}
                  </th>
                  <th className="p-4 text-right font-semibold text-foreground">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-t border-border hover:bg-muted/30 transition-colors"
                  >
                    <td className="p-4">
                      <Checkbox
                        checked={selectedUsers.includes(user.id)}
                        onCheckedChange={(checked) =>
                          handleSelectUser(user.id, checked as boolean)
                        }
                      />
                    </td>
                    <td className="p-4 text-foreground">{user.name}</td>
                    <td className="p-4 text-muted-foreground">{user.email}</td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(user)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(user.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle>{editingUser ? t("edit") : t("addUser")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t("name")}</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{t("email")}</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Enter email"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Users;
