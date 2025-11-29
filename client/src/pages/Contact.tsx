import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Send, MessageCircle, Mail, CheckCircle } from "lucide-react";
import { SiTelegram } from "react-icons/si";

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  message: z.string().min(10, "Pesan minimal 10 karakter"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Pesan terkirim!",
        description: "Tim kami akan segera menghubungi kamu.",
      });
    },
    onError: () => {
      toast({
        title: "Gagal mengirim",
        description: "Coba lagi nanti atau hubungi via Telegram.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <PageWrapper
      title="Kontak Support"
      subtitle="Butuh bantuan? Tim kami siap membantu kamu"
    >
      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="glass neon-border">
          <CardContent className="p-6">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Pesan Terkirim!</h3>
                <p className="text-muted-foreground mb-6">
                  Terima kasih sudah menghubungi kami. Tim support akan membalas 
                  dalam 1-24 jam kerja.
                </p>
                <Button variant="outline" onClick={() => setIsSubmitted(false)} data-testid="button-send-another">
                  Kirim Pesan Lagi
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <h2 className="text-xl font-display font-bold">Kirim Pesan</h2>
                </div>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nama Lengkap</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Masukkan nama kamu" 
                              className="glass border-white/10 focus:border-purple-500/50"
                              data-testid="input-name"
                              {...field} 
                            />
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
                            <Input 
                              type="email"
                              placeholder="email@example.com" 
                              className="glass border-white/10 focus:border-purple-500/50"
                              data-testid="input-email"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pesan</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tulis pesan atau pertanyaan kamu di sini..."
                              className="glass border-white/10 focus:border-purple-500/50 min-h-[150px] resize-none"
                              data-testid="input-message"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0"
                      disabled={mutation.isPending}
                      data-testid="button-submit-contact"
                    >
                      {mutation.isPending ? (
                        "Mengirim..."
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Kirim Pesan
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="glass neon-border-cyan">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <SiTelegram className="w-5 h-5 text-cyan-400" />
                </div>
                <h2 className="text-xl font-display font-bold">Hubungi via Telegram</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Untuk response lebih cepat, kamu bisa langsung hubungi admin 
                kami di Telegram.
              </p>
              <Button variant="outline" className="w-full neon-border-cyan" asChild data-testid="button-telegram">
                <a href="https://t.me/kifzldev" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat di Telegram
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="glass neon-border">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Waktu Respons</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Form Kontak</span>
                  <span>1-24 jam kerja</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Telegram</span>
                  <span className="text-cyan-400">1-6 jam</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Premium Support</span>
                  <span className="text-purple-400">Prioritas</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass neon-border">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Tips Sebelum Menghubungi</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
                  Cek halaman FAQ dulu, mungkin jawabannya sudah ada
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
                  Sertakan User ID kamu jika ada masalah akun
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
                  Jelaskan masalah dengan detail dan screenshot jika perlu
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5" />
                  Untuk masalah pembayaran, sertakan bukti transfer
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}
