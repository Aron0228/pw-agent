-- Rolling back this initial schema discards all stored runs and messages.
DROP TABLE public.messages;
DROP TABLE public.runs;
