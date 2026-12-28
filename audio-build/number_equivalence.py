"""Conservative ASR numeral transcription equivalence for German catalog.
Do not treat general phonetic substitutions, omitted articles/persons, or wrong forms as matches.
This only recognizes an unambiguous Arabic numeral for an actual number-card utterance.
An ASR numeral-equivalent screen is not proof of pronunciation or exact morphemes.
"""
import re
CARDINALS={'null':0,'eins':1,'zwei':2,'drei':3,'vier':4,'fünf':5,'sechs':6,'sieben':7,'acht':8,'neun':9,'zehn':10,'elf':11,'zwölf':12,'dreizehn':13,'vierzehn':14,'fünfzehn':15,'sechzehn':16,'siebzehn':17,'achtzehn':18,'neunzehn':19,'zwanzig':20,'einundzwanzig':21,'dreißig':30,'vierzig':40,'fünfzig':50,'sechzig':60,'siebzig':70,'achtzig':80,'neunzig':90,'hundert':100,'hunderteins':101,'zweihundert':200,'tausend':1000,'zweitausendeins':2001}
CARDINALS={k.casefold():v for k,v in CARDINALS.items()}
ORDINAL_DATES={'am ersten':1,'am zweiten':2,'am dritten':3,'am vierten':4}
def numeral_equivalence(row,asr):
 expected=row['spoken'].casefold(); t=asr.strip().casefold();cards=row['cards']
 if all(c['grammar']=='Числительное' for c in cards) and expected in CARDINALS:
  # ASR may end a sentence with a period; don't accept decimals, words, or punctuation inside the digits.
  m=re.fullmatch(r'(\d+)[.!?]?',t)
  if m and int(m.group(1))==CARDINALS[expected]:return 'cardinal-digit-equivalent'
 if expected in ORDINAL_DATES and all(c['kind']=='numeral-ordinal-date' for c in cards):
  m=re.fullmatch(r'am\s+(\d+)\.',t)
  if m and int(m.group(1))==ORDINAL_DATES[expected]:return 'ordinal-date-equivalent'
 return None
