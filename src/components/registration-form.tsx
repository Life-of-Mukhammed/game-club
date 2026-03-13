"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { User, Phone, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';

const registrationSchema = z.object({
  username: z.string().min(3, 'Ism kamida 3 ta belgidan iborat bo\'lishi kerak'),
  phoneNumber: z.string().min(9, 'Telefon raqami noto\'g\'ri'),
  password: z.string().min(8, 'Parol kamida 8 ta belgidan iborat bo\'lishi kerak'),
  confirmPassword: z.string(),
  terms: z.literal(true, {
    errorMap: () => ({ message: 'Shartlarga rozilik bildirishingiz kerak' }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Parollar mos kelmadi",
  path: ["confirmPassword"],
});

type RegistrationValues = z.infer<typeof registrationSchema>;

export function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      username: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  });

  async function onSubmit(values: RegistrationValues) {
    setIsSubmitting(true);
    // Simulyatsiya
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Registered:', values);
    setIsSubmitting(false);
    toast({
      title: "Muvaffaqiyatli",
      description: "Hisobingiz yaratildi! Xush kelibsiz.",
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6">
          {/* FOYDALANUVCHI ISMI */}
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground/80">
                  Foydalanuvchi ismi
                </FormLabel>
                <FormControl>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                    <Input 
                      placeholder="Ismingizni kiriting" 
                      className="h-14 pl-12 border-white/5 bg-[#0d1a1a] text-white focus:border-primary/50 focus:ring-primary/10 rounded-lg transition-all" 
                      {...field} 
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-[10px] text-destructive/80" />
              </FormItem>
            )}
          />

          {/* TELEFON RAQAMI */}
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground/80">
                  Telefon raqami
                </FormLabel>
                <FormControl>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                    <Input 
                      placeholder="+998 -- --- -- --" 
                      className="h-14 pl-12 border-white/5 bg-[#0d1a1a] text-white focus:border-primary/50 focus:ring-primary/10 rounded-lg transition-all" 
                      {...field} 
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-[10px] text-destructive/80" />
              </FormItem>
            )}
          />

          {/* PAROL */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground/80">
                  Parol
                </FormLabel>
                <FormControl>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                    <Input 
                      type={showPassword ? "text" : "password"}
                      placeholder="********" 
                      className="h-14 pl-12 pr-12 border-white/5 bg-[#0d1a1a] text-white focus:border-primary/50 focus:ring-primary/10 rounded-lg transition-all" 
                      {...field} 
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/40 hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage className="text-[10px] text-destructive/80" />
              </FormItem>
            )}
          />

          {/* PAROLNI TASDIQLASH */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground/80">
                  Parolni tasdiqlash
                </FormLabel>
                <FormControl>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                    <Input 
                      type="password" 
                      placeholder="********" 
                      className="h-14 pl-12 border-white/5 bg-[#0d1a1a] text-white focus:border-primary/50 focus:ring-primary/10 rounded-lg transition-all" 
                      {...field} 
                    />
                  </div>
                </FormControl>
                <FormMessage className="text-[10px] text-destructive/80" />
              </FormItem>
            )}
          />
        </div>

        {/* TERMS */}
        <FormField
          control={form.control}
          name="terms"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="h-5 w-5 border-white/10 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
              </FormControl>
              <FormLabel className="text-xs font-medium text-muted-foreground/60 leading-none">
                Men <span className="text-primary hover:underline cursor-pointer">Foydalanish shartlariga</span> roziman
              </FormLabel>
            </FormItem>
          )}
        />

        {/* SUBMIT BUTTON */}
        <Button 
          type="submit" 
          className="w-full h-16 bg-primary text-black font-black text-sm uppercase tracking-[0.2em] hover:bg-primary/90 transition-all active:scale-[0.98] shadow-[0_8px_30px_rgba(0,255,255,0.25)] rounded-lg" 
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            "Ro'yxatdan o'tish"
          )}
        </Button>
      </form>
    </Form>
  );
}
