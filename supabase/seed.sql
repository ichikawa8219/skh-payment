-- SKH各種決済 初期データ投入
-- schema.sql 実行後にこのSQLを実行してください

-- ============================================
-- サービス登録
-- ============================================

INSERT INTO services (slug, name, description, is_active) VALUES
  ('ai-engineer', 'AIエンジニア講座', 'SKH AIエンジニア養成講座', true);

-- ============================================
-- 決済リンク登録
-- ※ 以下はサンプルURL（J-Paymentの実際のURLに置き換えてください）
-- ============================================

-- AIエンジニア講座のservice_idを取得
-- 注: Supabase SQL Editorでは以下のように実行してください

DO $$
DECLARE
  ai_service_id uuid;
BEGIN
  SELECT id INTO ai_service_id FROM services WHERE slug = 'ai-engineer';

  INSERT INTO payment_links (service_id, amount, label, visa_master_url, jcb_amex_url, sort_order) VALUES
    (ai_service_id, 770000, '77万円', 'https://credit.j-payment.co.jp/link/visa-master/770000', 'https://credit.j-payment.co.jp/link/jcb-amex/770000', 1),
    (ai_service_id, 500000, '50万円', 'https://credit.j-payment.co.jp/link/visa-master/500000', 'https://credit.j-payment.co.jp/link/jcb-amex/500000', 2),
    (ai_service_id, 400000, '40万円', 'https://credit.j-payment.co.jp/link/visa-master/400000', 'https://credit.j-payment.co.jp/link/jcb-amex/400000', 3),
    (ai_service_id, 370000, '37万円', 'https://credit.j-payment.co.jp/link/visa-master/370000', 'https://credit.j-payment.co.jp/link/jcb-amex/370000', 4),
    (ai_service_id, 270000, '27万円', 'https://credit.j-payment.co.jp/link/visa-master/270000', 'https://credit.j-payment.co.jp/link/jcb-amex/270000', 5);
END $$;
