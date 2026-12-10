CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.assign_first_admin()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.assign_first_admin() FROM public, anon, authenticated;
CREATE TRIGGER on_auth_user_created_assign_first_admin
  AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.assign_first_admin();

CREATE TABLE public.news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  summary text NOT NULL,
  category text NOT NULL,
  image text NOT NULL DEFAULT 'arenaNoite',
  published_at timestamptz NOT NULL DEFAULT now(),
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX news_published_at_idx ON public.news (published_at DESC);

CREATE TABLE public.players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  number integer NOT NULL,
  position text NOT NULL,
  role text NOT NULL DEFAULT '',
  nationality text NOT NULL DEFAULT 'Brasil',
  age integer,
  height text NOT NULL DEFAULT '',
  foot text NOT NULL DEFAULT 'Destro',
  bio text NOT NULL DEFAULT '',
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  opponent text NOT NULL,
  competition text NOT NULL,
  match_at timestamptz NOT NULL,
  venue text NOT NULL DEFAULT '',
  is_home boolean NOT NULL DEFAULT true,
  score_corinthians integer,
  score_opponent integer,
  is_demo boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX matches_match_at_idx ON public.matches (match_at);

GRANT SELECT ON public.news, public.players, public.matches TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.news, public.players, public.matches TO authenticated;
GRANT ALL ON public.news, public.players, public.matches TO service_role;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read news" ON public.news FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can add news" ON public.news FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can edit news" ON public.news FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete news" ON public.news FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Anyone can read players" ON public.players FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can add players" ON public.players FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can edit players" ON public.players FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete players" ON public.players FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Anyone can read matches" ON public.matches FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can add matches" ON public.matches FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can edit matches" ON public.matches FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete matches" ON public.matches FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

GRANT DELETE ON public.fan_messages TO authenticated;
CREATE POLICY "Admins can delete fan messages" ON public.fan_messages FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

INSERT INTO public.news (title, summary, category, image, published_at, is_demo) VALUES
  ('Exemplo: elenco se reapresenta e inicia preparação para a temporada', 'Texto de demonstração. Aqui entra um resumo curto da notícia sobre a reapresentação do grupo e os primeiros treinos.', 'Bastidores', 'treino', '2026-12-09T12:00:00-03:00', true),
  ('Exemplo: clube anuncia reforço para o meio-campo', 'Texto de demonstração. Aqui entra o resumo de uma contratação, com tempo de contrato e características do jogador.', 'Contratações', 'lance', '2026-12-08T12:00:00-03:00', true),
  ('Exemplo: ingressos para o próximo jogo em casa já estão à venda', 'Texto de demonstração. Aqui entram as informações de venda de ingressos, setores e horários de abertura dos portões.', 'Partidas', 'arenaNoite', '2026-12-07T12:00:00-03:00', true),
  ('Exemplo: atacante fala sobre a fase e a relação com a Fiel', 'Texto de demonstração. Aqui entra o resumo de uma entrevista com um jogador do elenco.', 'Jogadores', 'torcida', '2026-12-05T12:00:00-03:00', true),
  ('Exemplo: o que se sabe sobre a janela de transferências', 'Texto de demonstração. Aqui entra um panorama das negociações em andamento, entradas e saídas.', 'Mercado da bola', 'trofeu', '2026-12-04T12:00:00-03:00', true),
  ('Exemplo: bastidores da vitória em casa', 'Texto de demonstração. Aqui entra o relato do vestiário, da preleção e da festa depois do apito final.', 'Bastidores', 'comemoracao', '2026-12-02T12:00:00-03:00', true),
  ('Exemplo: análise tática da última partida', 'Texto de demonstração. Aqui entra a análise do jogo, com os principais lances e números.', 'Partidas', 'arenaInterna', '2026-11-30T12:00:00-03:00', true),
  ('Exemplo: torcida prepara mosaico para o clássico', 'Texto de demonstração. Aqui entra a notícia sobre a festa programada nas arquibancadas.', 'Bastidores', 'mosaico', '2026-11-28T12:00:00-03:00', true);

INSERT INTO public.players (number, name, position, role, nationality, age, height, foot, bio, is_demo)
SELECT v.number, v.name, v.position, v.role, v.nationality, v.age, v.height, v.foot,
  'Perfil de demonstração. Aqui entra um texto curto sobre a carreira e as características do jogador.', true
FROM (VALUES
  (1, 'Goleiro Exemplo Um', 'Goleiros', 'Goleiro', 'Brasil', 29, '1,92 m', 'Destro'),
  (12, 'Goleiro Exemplo Dois', 'Goleiros', 'Goleiro', 'Brasil', 24, '1,90 m', 'Destro'),
  (2, 'Lateral Exemplo Direito', 'Defensores', 'Lateral-direito', 'Brasil', 26, '1,76 m', 'Destro'),
  (3, 'Zagueiro Exemplo Um', 'Defensores', 'Zagueiro', 'Brasil', 30, '1,88 m', 'Destro'),
  (4, 'Zagueiro Exemplo Dois', 'Defensores', 'Zagueiro', 'Argentina', 27, '1,86 m', 'Canhoto'),
  (6, 'Lateral Exemplo Esquerdo', 'Defensores', 'Lateral-esquerdo', 'Brasil', 23, '1,78 m', 'Canhoto'),
  (13, 'Zagueiro Exemplo Três', 'Defensores', 'Zagueiro', 'Paraguai', 25, '1,89 m', 'Destro'),
  (5, 'Volante Exemplo Um', 'Meio-campistas', 'Volante', 'Brasil', 28, '1,82 m', 'Destro'),
  (8, 'Meia Exemplo Um', 'Meio-campistas', 'Meia central', 'Brasil', 25, '1,79 m', 'Destro'),
  (10, 'Meia Exemplo Dez', 'Meio-campistas', 'Meia armador', 'Argentina', 31, '1,74 m', 'Canhoto'),
  (14, 'Volante Exemplo Dois', 'Meio-campistas', 'Volante', 'Uruguai', 26, '1,84 m', 'Destro'),
  (20, 'Meia Exemplo Dois', 'Meio-campistas', 'Meia ofensivo', 'Brasil', 21, '1,77 m', 'Ambidestro'),
  (7, 'Ponta Exemplo Direito', 'Atacantes', 'Ponta-direita', 'Brasil', 24, '1,75 m', 'Canhoto'),
  (9, 'Centroavante Exemplo Nove', 'Atacantes', 'Centroavante', 'Brasil', 29, '1,85 m', 'Destro'),
  (11, 'Ponta Exemplo Esquerdo', 'Atacantes', 'Ponta-esquerda', 'Peru', 27, '1,73 m', 'Destro'),
  (19, 'Atacante Exemplo Dois', 'Atacantes', 'Segundo atacante', 'Brasil', 20, '1,80 m', 'Destro')
) AS v(number, name, position, role, nationality, age, height, foot);

INSERT INTO public.matches (opponent, competition, match_at, venue, is_home, score_corinthians, score_opponent, is_demo) VALUES
  ('Adversário A', 'Campeonato (exemplo)', '2026-12-13T16:00:00-03:00', 'Neo Química Arena, São Paulo', true, NULL, NULL, true),
  ('Adversário B', 'Copa (exemplo)', '2026-12-17T21:30:00-03:00', 'Estádio do adversário', false, NULL, NULL, true),
  ('Adversário C', 'Campeonato (exemplo)', '2026-12-20T18:30:00-03:00', 'Neo Química Arena, São Paulo', true, NULL, NULL, true),
  ('Adversário D', 'Estadual (exemplo)', '2027-01-16T19:00:00-03:00', 'Estádio do adversário', false, NULL, NULL, true),
  ('Adversário E', 'Campeonato (exemplo)', '2026-12-06T16:00:00-03:00', 'Neo Química Arena, São Paulo', true, 2, 0, true),
  ('Adversário F', 'Campeonato (exemplo)', '2026-12-02T20:00:00-03:00', 'Estádio do adversário', false, 1, 1, true),
  ('Adversário G', 'Copa (exemplo)', '2026-11-28T21:30:00-03:00', 'Neo Química Arena, São Paulo', true, 3, 1, true),
  ('Adversário H', 'Campeonato (exemplo)', '2026-11-22T18:30:00-03:00', 'Estádio do adversário', false, 0, 1, true);