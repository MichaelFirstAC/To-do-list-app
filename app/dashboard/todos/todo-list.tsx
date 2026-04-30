"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createTodo, deleteTodo, updateTodo } from "./actions";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { CalendarDays, CheckCircle2, Loader2, Pencil, Plus, Sparkles, Trash2 } from "lucide-react";
import { formatShortDate } from "@/lib/format-date";

export type TodoItem = {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
};

type TodoListProps = {
  initialTodos: TodoItem[];
};

export function TodoList({ initialTodos }: TodoListProps) {
  const router = useRouter();
  const [todos, setTodos] = useState<TodoItem[]>(initialTodos);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    setTodos(initialTodos);
  }, [initialTodos]);

  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);
  const completionRate = todos.length === 0 ? 0 : Math.round((completedCount / todos.length) * 100);

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const title = formData.get("title")?.toString().trim();

    if (!title) {
      toast.error("Title is required.");
      return;
    }

    setIsAdding(true);

    try {
      await toast.promise(
        (async () => {
          const result = await createTodo(formData);
          if (!result.success) {
            throw new Error(result.error);
          }

          form.reset();
          router.refresh();
        })(),
        {
          loading: "Adding todo...",
          success: "Todo added.",
          error: (err) => (err instanceof Error ? err.message : "Something went wrong."),
        }
      );
    } catch {
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggleComplete = async (todo: TodoItem) => {
    try {
      await toast.promise(
        (async () => {
          const result = await updateTodo(todo.id, { completed: !todo.completed });
          if (!result.success) {
            throw new Error(result.error);
          }

          setTodos((prev) => prev.map((item) => (item.id === todo.id ? { ...item, completed: !item.completed } : item)));
          router.refresh();
        })(),
        {
          loading: todo.completed ? "Reopening todo..." : "Marking todo complete...",
          success: todo.completed ? "Todo reopened." : "Todo completed.",
          error: (err) => (err instanceof Error ? err.message : "Failed to update."),
        }
      );
    } catch {
    }
  };

  const handleEdit = async (todoId: string, title: string, description: string | null) => {
    if (!title.trim()) {
      toast.error("Title cannot be empty.");
      return;
    }

    setEditingId(todoId);

    try {
      await toast.promise(
        (async () => {
          const result = await updateTodo(todoId, {
            title: title.trim(),
            description: description?.trim() || null,
          });

          if (!result.success) {
            throw new Error(result.error);
          }

          router.refresh();
        })(),
        {
          loading: "Saving todo...",
          success: "Todo updated.",
          error: (err) => (err instanceof Error ? err.message : "Failed to update."),
        }
      );
    } catch {
    } finally {
      setEditingId(null);
    }
  };

  const handleDelete = async (todoId: string) => {
    setDeletingId(todoId);

    try {
      await toast.promise(
        (async () => {
          const result = await deleteTodo(todoId);
          if (!result.success) {
            throw new Error(result.error);
          }

          setTodos((prev) => prev.filter((item) => item.id !== todoId));
          router.refresh();
        })(),
        {
          loading: "Deleting todo...",
          success: "Todo deleted.",
          error: (err) => (err instanceof Error ? err.message : "Failed to delete."),
        }
      );
    } catch {
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="overflow-hidden border-border/70 bg-slate-950 text-white shadow-[0_30px_90px_-55px_rgba(15,23,42,0.9)]">
          <CardContent className="relative p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.28),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(251,191,36,0.2),transparent_28%),linear-gradient(145deg,rgba(15,23,42,0.96),rgba(10,15,27,0.94))]" />
            <div className="relative space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium uppercase tracking-[0.32em] text-white/70 backdrop-blur">
                <Sparkles className="size-3.5" />
                Task board
              </div>

              <div className="max-w-2xl space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">My Todo List</h1>
                <p className="max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                  Add, edit, and complete your tasks in a layout that keeps the active work
                  visible and the completed work easy to review.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <TaskMetric label="Total" value={`${todos.length}`} />
                <TaskMetric label="Completed" value={`${completedCount}`} />
                <TaskMetric label="Progress" value={`${completionRate}%`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <MiniTaskCard icon={CalendarDays} label="Open" value={`${activeTodos.length}`} detail="Ready for action" />
          <MiniTaskCard icon={CheckCircle2} label="Done" value={`${completedTodos.length}`} detail="Already cleared" />
          <MiniTaskCard icon={CalendarDays} label="Last sync" value="Live" detail="Updates refresh immediately" />
        </div>
      </section>

      <Card className="border-border/70 bg-background/85 backdrop-blur-xl">
        <CardHeader className="space-y-3 border-b border-border/70 pb-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">Add a new todo</p>
              <CardTitle className="mt-2 text-2xl">Create a task</CardTitle>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3 py-2 text-xs text-muted-foreground sm:flex">
              <Plus className="size-3.5" />
              Keep it short and clear
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleCreate} className="grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" placeholder="What needs to be done?" required maxLength={500} disabled={isAdding} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Input id="description" name="description" placeholder="Add details…" maxLength={1000} disabled={isAdding} />
            </div>
            <Button type="submit" disabled={isAdding} className="w-full lg:w-auto">
              {isAdding ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Adding…
                </>
              ) : (
                <>
                  <Plus className="size-4" />
                  Add task
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <TaskColumn
          title="Open tasks"
          description="These are the items still waiting on attention."
          todos={activeTodos}
          emptyMessage="No open tasks. Add one above and it will appear here."
          onToggleComplete={handleToggleComplete}
          onEdit={handleEdit}
          editingId={editingId}
          deletingId={deletingId}
          onOpenDelete={setDeletingId}
          onCloseDelete={() => setDeletingId(null)}
          onDelete={handleDelete}
          onCloseEdit={() => setEditingId(null)}
        />

        <TaskColumn
          title="Completed tasks"
          description="Finished items stay visible for reference."
          todos={completedTodos}
          emptyMessage="Nothing completed yet. Clear a task and it will show up here."
          onToggleComplete={handleToggleComplete}
          onEdit={handleEdit}
          editingId={editingId}
          deletingId={deletingId}
          onOpenDelete={setDeletingId}
          onCloseDelete={() => setDeletingId(null)}
          onDelete={handleDelete}
          onCloseEdit={() => setEditingId(null)}
        />
      </div>
    </div>
  );
}

function TaskColumn({
  title,
  description,
  todos,
  emptyMessage,
  onToggleComplete,
  onEdit,
  editingId,
  deletingId,
  onOpenDelete,
  onCloseDelete,
  onDelete,
  onCloseEdit,
}: {
  title: string;
  description: string;
  todos: TodoItem[];
  emptyMessage: string;
  onToggleComplete: (todo: TodoItem) => Promise<void>;
  onEdit: (todoId: string, title: string, description: string | null) => Promise<void>;
  editingId: string | null;
  deletingId: string | null;
  onOpenDelete: (todoId: string) => void;
  onCloseDelete: () => void;
  onDelete: (todoId: string) => Promise<void>;
  onCloseEdit: () => void;
}) {
  return (
    <Card className="border-border/70 bg-background/85 backdrop-blur-xl">
      <CardHeader className="space-y-2 border-b border-border/70 pb-6">
        <CardTitle className="text-xl">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="p-6">
        {todos.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border/70 bg-muted/20 p-6 text-sm text-muted-foreground">
            {emptyMessage}
          </div>
        ) : (
          <ul className="space-y-3">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="group rounded-[1.5rem] border border-border/70 bg-card/85 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-border hover:shadow-lg"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <Checkbox
                      id={`check-${todo.id}`}
                      checked={todo.completed}
                      onCheckedChange={() => onToggleComplete(todo)}
                      className="mt-1 shrink-0"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <label
                        htmlFor={`check-${todo.id}`}
                        className={`block cursor-pointer text-base font-medium ${todo.completed ? "text-muted-foreground line-through" : "text-foreground"}`}
                      >
                        {todo.title}
                      </label>
                      {todo.description && (
                        <p className="line-clamp-2 text-sm text-muted-foreground">{todo.description}</p>
                      )}
                      <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                        Updated {formatShortDate(todo.updatedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end lg:self-start">
                    <EditTodoDialog
                      todo={todo}
                      onSave={onEdit}
                      isEditing={editingId === todo.id}
                      onOpenChange={(open) => !open && onCloseEdit()}
                    />
                    <AlertDialog open={deletingId === todo.id} onOpenChange={(open) => !open && onCloseDelete()}>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete todo</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete &quot;{todo.title}&quot;? This cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(todo.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                      <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => onOpenDelete(todo.id)}>
                        <Trash2 className="size-4" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </AlertDialog>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function TaskMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur">
      <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">{label}</p>
      <p className="mt-2 text-sm font-medium text-white">{value}</p>
    </div>
  );
}

function MiniTaskCard({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <Card className="border-border/70 bg-background/85 backdrop-blur-xl">
      <CardContent className="space-y-3 p-6">
        <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-muted text-foreground">
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-3xl font-semibold tracking-tight text-foreground">{value}</p>
        </div>
        <p className="text-sm text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}

function EditTodoDialog({
  todo,
  onSave,
  isEditing,
  onOpenChange,
}: {
  todo: TodoItem;
  onSave: (id: string, title: string, description: string | null) => Promise<void>;
  isEditing: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description ?? "");
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(todo.id, title, description || null).then(() => setOpen(false));
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) {
          setTitle(todo.title);
          setDescription(todo.description ?? "");
        }
        setOpen(nextOpen);
        onOpenChange(nextOpen);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="shrink-0" disabled={isEditing}>
          <Pencil className="h-4 w-4" />
          <span className="sr-only">Edit</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit todo</DialogTitle>
          <DialogDescription>Change the title and description.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-title">Title</Label>
            <Input id="edit-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required maxLength={500} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-description">Description (optional)</Label>
            <Input id="edit-description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" maxLength={1000} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}