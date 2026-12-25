const initial = {
 stock: [
 ['P-101',['コピー用紙 A4','A4 copy paper'],0,48,20],
 ['P-102',['封筒 長形3号','Naga 3 envelopes'],1,12,15],
 ['P-103',['クリアファイル 透明','Clear folders'],0,85,30],
 ['P-104',['ラベル用紙 12面','12-up label sheets'],0,18,20],
 ['P-105',['油性ペン 黒','Black markers'],1,36,12],
 ['P-106',['梱包用テープ','Packing tape'],1,0,10],
 ['P-107',['納品書用紙 連続複写式','Continuous delivery note forms'],0,52,20],
 ['P-108',['伝票保存箱','Archive boxes'],1,24,10]
 ].map(([id,name,group,qty,min])=>({id,name,group,qty,min})),
 expense: [
 ['E-201',['展示会の資料印刷','Exhibition handouts'],0,3600,'12-01'],
 ['E-202',['品川駅からの交通費','Transit from Shinagawa'],0,840,'12-02'],
 ['E-203',['取引先への書類発送','Courier to client'],1,1200,'12-02'],
 ['E-204',['月例会議の会場費','Meeting room rental'],0,12800,'12-03'],
 ['E-205',['検品用手袋','Inspection gloves'],1,2160,'12-04']
 ].map(([id,name,group,amount,date])=>({id,name,group,amount,date:'2026-'+date})),
 docs: [
 ['D-301',['月次棚卸の手順','Monthly stock count'],0,['最終営業日に実数を記録する。','Record counts on the last business day.']],
 ['D-302',['経費精算の手引き','Expense policy'],1,['領収書を添付する。','Attach the receipt.']],
 ['D-303',['入出庫記録の保管と管理責任者の引き継ぎ','Stock records and handover of responsibilities'],0,['管理者が台帳を確認する。','The supervisor checks the register.']],
 ['D-304',['出張の事前申請','Travel requests'],1,['出発前に申請する。','Apply before departure.']],
 ['D-305',['発送時の確認事項','Dispatch checks'],0,['宛名と数量を照合する。','Check the recipient and quantity.']]
 ].map(([id,name,group,body])=>({id,name,group,body}))
}
