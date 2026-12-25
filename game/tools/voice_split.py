# 합쳐 받은 녹음 하나를 묶음으로 나눠 자르고 게임에 넣는다.  python3 tools/voice_split.py <mp3>
import subprocess,sys,json,os
CUE='''63 0.00 17.44
64 21.44 20.72
65 46.16 16.32
66 66.48 20.40
67 90.88 26.88
68 121.76 18.40
69 144.16 33.28
70 181.44 37.60
71 223.04 30.64
72 257.68 16.96
73 278.64 5.76
74 288.40 13.76
75 306.16 37.44
76 347.60 26.32
77 377.92 26.64
78 408.56 28.56
79 441.12 36.16
80 481.28 25.20
81 510.48 24.24
82 538.72 18.88
83 561.60 23.36
84 588.96 33.84
85 626.80 31.04
86 661.84 11.12
87 676.96 35.12
88 716.08 36.32
89 756.40 29.12
90 789.52 16.64
91 810.16 16.72
92 830.88 40.48
93 875.36 11.20
94 890.56 5.12
95 899.68 16.48'''
# 검사 뒤에 고친 대사 (baito_voice_fix.mp3):  python3 tools/voice_split.py <mp3> fix
FIX='''96 0.0 31.36
97 35.36 10.32
98 49.68 1.28
99 54.96 26.0
100 84.96 16.48
101 105.44 7.92
102 117.36 26.64
103 148.0 13.2
104 165.2 14.08
105 183.28 12.4
106 199.68 14.8
107 218.48 12.72
108 235.2 2.96
109 242.16 2.16'''
# 늘린 이야기 (baito_voice_story.mp3):  python3 tools/voice_split.py <mp3> story
STORY='''110 0 33.04
111 37.04 30.88
112 71.92 35.2
113 111.12 32.72
114 147.84 12.4
115 164.24 14.32
116 182.56 14.4
117 200.96 14.56'''
if 'fix' in sys.argv[2:]:CUE=FIX
# 주인공의 대답을 상대의 다음 말에 맞춰 밝게 또는 차분하게 (baito_voice_mood2.mp3):  python3 tools/voice_split.py <mp3> mood
MOOD='''123 0 8.16
122 12.16 26.96
118 43.12 25.36
120 72.48 9.28'''
# 1일차 러시의 새 주문 (baito_voice_oden.mp3):  python3 tools/voice_split.py <mp3> oden
ODEN='''124 0 11.2
125 15.2 9.52
126 28.72 27.6'''
# 3일차 ご利用ですか (baito_voice_goriyo.mp3):  python3 tools/voice_split.py <mp3> goriyo
if 'goriyo' in sys.argv[2:]:CUE='127 0 8.12'
if 'oden' in sys.argv[2:]:CUE=ODEN
if 'mood' in sys.argv[2:]:CUE=MOOD
if 'story' in sys.argv[2:]:CUE=STORY
os.makedirs('/tmp/vsplit',exist_ok=True);ME='voice/clips/me.json';old=json.load(open(ME));json.dump({},open(ME,'w'))   # 주인공은 새로 자른 것만 또렷하게 다듬고 합친다
for l in CUE.split('\n'):
    n,a,d=l.split();f=f'/tmp/vsplit/{n}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',a,'-t',str(float(d)+.6),'-i',sys.argv[1],f],check=True)
    r=subprocess.run([sys.executable,'tools/voice_cut.py',f,n],capture_output=True,text=True);print(n,r.stdout.strip().split('\n')[-1],r.stderr[-200:]);[print('  ',x) for x in r.stdout.split('\n') if '확인' in x and '←' in x]
subprocess.run([sys.executable,'tools/voice_power.py','me','-13'],check=True);new=json.load(open(ME));old.update(new);json.dump(old,open(ME,'w'),ensure_ascii=False);print('주인공',len(new),'줄 새로',len(old),'줄 모두')
