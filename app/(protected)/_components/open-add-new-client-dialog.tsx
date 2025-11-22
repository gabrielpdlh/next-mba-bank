"use client"

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import z from "zod";

const addNewClientFormSchema = z.object({
  nome: z.string().min(1, "Email ou Usuário é obrigatório"),
  cpf: z.string().min(1, "Senha é obrigatória!"),
  email: z.email().min(1, "Email é obrigatório!"),
  id: z.string().min(1),
  ativo: z.enum(["true", "false"]),
  observacoes: z.string().min(1),
});

const NewClientDialog = () => {
  const form = useForm<z.infer<typeof addNewClientFormSchema>>({
    resolver: zodResolver(addNewClientFormSchema),
    defaultValues: {
      cpf: "",
      nome: "",
      email: "",
      id: "",
      observacoes: "",
      ativo: "true",
    },
  });
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Cadastrar Novo Cliente</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="font-semibold text-xl">Cadastrar Novo Cliente</DialogHeader>
        <Form {...form}>
          <form className="space-y-5">
            <FormField
              control={form.control}
              name="nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome do Cliente</FormLabel>
                  <FormControl>
                    <Input placeholder="Digite o nome do cliente" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="cpf"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <FormControl>
                    <Input placeholder="Digite seu CPF" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Digite seu Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="observacoes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observações</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Digite as Obervalções do Cliente"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="ativo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex gap-5"
                    >
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value="true" id="ativo" />
                        <Label htmlFor="ativo">Ativo</Label>
                      </div>

                      <div className="flex items-center gap-3">
                        <RadioGroupItem value="false" id="desativo" />
                        <Label htmlFor="desativo">Desativo</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button>Entrar</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default NewClientDialog;
