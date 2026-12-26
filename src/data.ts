export const scholar = 'https://scholar.google.com/citations?user=f36mEvQAAAAJ&hl=zh-CN'
export const email = 'guozh29@mail2.sysu.edu.cn'

export type Paper = {
  date: string
  venue: string
  title: string
  authors: string
  url: string
  coFirstAuthors?: string[]
  equalContributors?: string[]
  correspondingAuthors?: string[]
  resources?: Partial<Record<'project' | 'github' | 'hf' | 'dataset' | 'earlierVersion', string>>
  highlight?: readonly [english: string, chinese: string]
}

// ISO dates refer to online publication or the first posted preprint version.
const publications: Paper[] = [
  {
    "date": "2026-12-21",
    "venue": "arXiv",
    "title": "O-Machine: Asynchronous Agent Harnesses for Persistent Intelligence",
    "authors": "Xiaohang Nie, Zhengxi Yu, Youling Xiang, Zihan Guo, Hanwen Zhu, Yuanjian Zhou, Weinan Zhang",
    "url": "https://arxiv.org/abs/2612.34304",
    "coFirstAuthors": [
      "Xiaohang Nie",
      "Zhengxi Yu"
    ],
    "correspondingAuthors": [
      "Yuanjian Zhou",
      "Weinan Zhang"
    ],
    "resources": {
      "github": "https://github.com/EricSanchezok/o-machine"
    }
  },
  {
    "date": "2026-12-06",
    "venue": "arXiv",
    "title": "PAI-Router: A MaaS Platform for Universal Physical AI",
    "authors": "Hanye Zhao, Feng Jiang, Yang Tang, Zhe Cao, Zhengbang Zhu, Zicai Cui, Zihan Guo, Yukai Wang, Xinyu Li, Yuxiang Zhou, Jisong Cai, Zongbao Dai, Zhi Han, Baole Fang, Haoxiang Ma, Xing Gao, Yang Li, Ming Zhou, Weinan Zhang",
    "url": "https://arxiv.org/abs/2612.09630",
    "coFirstAuthors": [
      "Hanye Zhao",
      "Feng Jiang",
      "Yang Tang"
    ],
    "correspondingAuthors": [
      "Ming Zhou",
      "Weinan Zhang"
    ],
    "resources": {
      "project": "https://pai-router.shlab.org.cn/"
    }
  },
  {
    "date": "2026-11-26",
    "venue": "arXiv",
    "title": "EnRealWorld: 4D World Creation as Agentic Engineering",
    "authors": "Zihan Guo, Yuanyi Song, Yuan Yuan, Zicai Cui, Chenxi Zeng, Shuai Shao, Haoyuan Li, Qihang Cao, Zunnan Xu, Dongzhan Zhou, Ming Zhou, Jianghao Lin, Yang Li, Weinan Zhang",
    "url": "https://arxiv.org/abs/2611.36327",
    "coFirstAuthors": [
      "Zihan Guo",
      "Yuanyi Song"
    ],
    "correspondingAuthors": [
      "Jianghao Lin",
      "Yang Li",
      "Weinan Zhang"
    ],
    "resources": {
      "project": "https://zihanguo1024.github.io/EnRealWorld/",
      "github": "https://github.com/ZihanGuo1024/EnRealWorld",
      "hf": "https://huggingface.co/papers/2611.36327"
    },
    "highlight": [
      "We cast 4D world creation as a sequential decision process over a hybrid discrete–continuous search space. Multi-role agentic engineering turns multimodal observations into executable, physically verified 4D worlds.",
      "我们将四维世界的生成建模为离散与连续变量混合搜索空间中的序贯决策过程。多个智能体分工协作，将多模态观测转化为可执行、经过物理验证的四维世界。"
    ]
  },
  {
    "date": "2026-11-18",
    "venue": "arXiv",
    "title": "How Complete Must an Environment Be to Train a Capable GUI Agent?",
    "authors": "Jingxing Wang, Teng Wang, Xingyu Lou, Zihan Guo, Jun Wang, Weiwen Liu, Weinan Zhang, Jianghao Lin",
    "url": "https://arxiv.org/abs/2611.23946",
    "resources": {
      "hf": "https://huggingface.co/papers/2611.23946",
      "github": "https://github.com/Hydr0pon1c/Mobilegym-lite"
    }
  },
  {
    "date": "2026-10-19",
    "venue": "arXiv",
    "title": "Physical AI: Concepts, Techniques, and Challenges",
    "authors": "Weinan Zhang, Chunhua Shen, Tianfan Xue, Bin Zhao, Bingqi Jiang, Zihan Guo, Zicai Cui, Yang Li, Ming Zhou, Xinyuan Chen, Lihe Ding, Xiao Chen, Yujin Wang, Shi Guo, Junting Dong, Tao Lu, Xing Shen, Haoyu Guo, Yao Mu, Haiyong Yu, Haoxiang Ma, Fuxian Huang, Qiaojun Yu, Yunsong Zhou, Kailin Li, Zirui Wang, Yufei Xue, Weishuai Zeng, Tao Huang, Zhigang Wang, Junli Liu, Pengyuan Wu, Pingrui Zhang, Haotian Wang, Dongzhan Zhou, Jiafei Cao, Feng Yuan, Xinyi Ye, Quanli Xuan, Mulin Yu, Shangding Gu, Kaiwen Song, Dong Wang, Jiarui Li, Kehui Liu, Zhongjie Jia, Dongjiang Li, Jiacheng Bao, Haoran Yang, Zhaoqing Chen, Yiming Sun, Bowen Zhou",
    "url": "https://arxiv.org/abs/2610.27045",
    "resources": {
      "project": "https://internrobotics.github.io/physical-AI-book/",
      "github": "https://github.com/InternRobotics/physical-AI-book"
    }
  },
  {
    "date": "2026-10-15",
    "venue": "Preprint",
    "title": "Where the Harness Meets the Physical World: A Survey of the Physical Agentic Harness",
    "authors": "Chenxi Zeng, Zihan Guo, Zicai Cui, Yang Tang, Yue Xin, Zhi Han, Liuhaichen Yang, Shao Zhang, Chen Zhang, Yishuai Cai, Chao Wu, Bingqi Jiang, Jingjing Zhang, Dongzhan Zhou, Shuyue Hu, Ming Zhou, Weinan Zhang, Yang Li",
    "url": "https://engrxiv.org/preprint/download/8659/14249/12454",
    "coFirstAuthors": [
      "Chenxi Zeng", "Zihan Guo", "Zicai Cui", "Yang Tang", "Yue Xin", "Zhi Han", "Liuhaichen Yang"
    ],
    "correspondingAuthors": ["Weinan Zhang", "Yang Li"],
    "resources": { "earlierVersion": "https://www.preprints.org/manuscript/202610.2613" }
  },
  {
    "date": "2026-10-14",
    "venue": "arXiv",
    "title": "DynThinker: Unifying Static 3D and Dynamic 4D Spatial Reasoning",
    "authors": "Qihang Cao, Haoyuan Li, Zihan Guo, Sensen Gao, Zihui Gao, Huixin Zhang, Fan He, Jianhua Han, Hang Xu, Xiaodan Liang, Jia-Wang Bian",
    "url": "https://arxiv.org/abs/2610.20598",
    "coFirstAuthors": [
      "Qihang Cao",
      "Haoyuan Li"
    ],
    "correspondingAuthors": [
      "Jia-Wang Bian"
    ]
  },
  {
    "date": "2026-10-14",
    "venue": "arXiv",
    "title": "GeoThinker-F: Endogenous Predictive World Representations for Fast Spatial Intelligence",
    "authors": "Haoyuan Li, Qihang Cao, Huanyuan Zhou, Xin Hu, Sijia Chen, Zihan Guo, Kun Xiang, Yunshuang Nie, Tao Tang, Xinlong Zheng, Jia-Wang Bian, Xianming Liu, Xiaodan Liang",
    "url": "https://arxiv.org/abs/2610.20592",
    "coFirstAuthors": [
      "Haoyuan Li",
      "Qihang Cao"
    ],
    "correspondingAuthors": [
      "Xiaodan Liang"
    ],
    "resources": {
      "project": "https://qihangcao.github.io/GeoThinker-Family-Website/",
      "hf": "https://huggingface.co/papers/2610.20592",
      "github": "https://github.com/Li-Hao-yuan/GeoThinker"
    }
  },
  {
    "date": "2026-10-12",
    "venue": "arXiv",
    "title": "PhysCodeGym: Benchmarking Coding Agents for Physically Verifiable 4D Reconstruction",
    "authors": "Shuai Shao, Jinchen He, Cunxin Fan, Zihan Guo, Shijian Wang, Qihan Ren, Kangning Zhang, Zunnan Xu, Haoyuan Li, Hao Wang, Jianghao Lin, Weiwen Liu, Weinan Zhang",
    "url": "https://arxiv.org/abs/2610.17288",
    "coFirstAuthors": [
      "Shuai Shao",
      "Jinchen He",
      "Cunxin Fan",
      "Zihan Guo"
    ],
    "correspondingAuthors": [
      "Zihan Guo",
      "Jianghao Lin",
      "Weiwen Liu",
      "Weinan Zhang"
    ],
    "resources": {
      "project": "https://shaoshuai0605.github.io/PhysCodeGym-Project-Page/",
      "github": "https://github.com/ShaoShuai0605/PhysCodeGym",
      "dataset": "https://huggingface.co/datasets/ShaoShuai0605/PhysCodeGym"
    }
  },
  {
    "date": "2026-10-12",
    "venue": "arXiv",
    "title": "Embodied Skill Bench: Benchmarking How Well Agents with Embodied Skills Perform on Physical Tasks",
    "authors": "Zhi Han, Zihan Guo, Chenxi Zeng, Zicai Cui, Yue Xin, Ming Zhou, Dongzhan Zhou, Weinan Zhang, Yang Li",
    "url": "https://arxiv.org/abs/2610.16238",
    "coFirstAuthors": [
      "Zhi Han",
      "Zihan Guo"
    ],
    "correspondingAuthors": [
      "Weinan Zhang",
      "Yang Li"
    ],
    "resources": {
      "github": "https://github.com/HanZhi306/EmbodiedSkill-Bench"
    }
  },
  {
    "date": "2026-10-01",
    "venue": "Proceedings of the ACM on Programming Languages",
    "title": "Staged Multi-step UTXO Workflows via Recursive Invariants",
    "authors": "Shuyang Tang, Sherman S. M. Chow, Hongfei Fu, Zihan Guo, Guoqiang Li",
    "url": "https://doi.org/10.1145/3839489",
    "correspondingAuthors": [
      "Hongfei Fu"
    ]
  },
  {
    "date": "2026-09-29",
    "venue": "ICML 2026",
    "title": "Thinking with Geometry: Active Geometry Integration for Spatial Reasoning",
    "authors": "Haoyuan Li, Qihang Cao, Tao Tang, Kun Xiang, Zihan Guo, Jianhua Han, JiaWang Bian, Hang Xu, Xiaodan Liang",
    "url": "https://proceedings.mlr.press/v306/li26j.html",
    "coFirstAuthors": [
      "Haoyuan Li",
      "Qihang Cao"
    ],
    "correspondingAuthors": [
      "Xiaodan Liang"
    ],
    "resources": {
      "project": "https://qihangcao.github.io/GeoThinker-Family-Website/",
      "hf": "https://huggingface.co/papers/2602.06037",
      "github": "https://github.com/Li-Hao-yuan/GeoThinker",
      "earlierVersion": "https://arxiv.org/abs/2602.06037"
    }
  },
  {
    "date": "2026-08-17",
    "venue": "arXiv",
    "title": "Skill2Query: Exploiting Skill Structure to Generate Pseudo-Queries for Agent Skill Retrieval",
    "authors": "Lihui Ding, Zihan Guo, Bingwei Lu, Chenyu Zhou, Yuanjian Zhou, Weinan Zhang, Jianghao Lin, Dongdong Ge",
    "url": "https://arxiv.org/abs/2608.16071",
    "coFirstAuthors": [
      "Lihui Ding",
      "Zihan Guo"
    ],
    "correspondingAuthors": [
      "Zihan Guo",
      "Jianghao Lin"
    ],
    "resources": {
      "github": "https://github.com/ZihanGuo1024/Skill2Query"
    }
  },
  {
    "date": "2026-08-06",
    "venue": "arXiv",
    "title": "SkillTV-Bench: Benchmarking How Well Judges Perform on Skill-Augmented Agentic Execution",
    "authors": "Zhi Han, Chenxi Zeng, Liuhaichen Yang, Zihan Guo, Ming Zhou, Yang Li",
    "url": "https://arxiv.org/abs/2608.05573",
    "correspondingAuthors": [
      "Zihan Guo",
      "Ming Zhou",
      "Yang Li"
    ],
    "resources": {
      "github": "https://github.com/HanZhi306/SkillTV-Bench"
    }
  },
  {
    "date": "2026-07-23",
    "venue": "Zenodo",
    "title": "InternLab: A Governed Network of Physically Intelligent Autonomous Laboratories for Open-world Scientific Discovery",
    "authors": "Yang Li, Ming Zhou, Dongzhan Zhou, Ziyuan Ma, Hao Wang, Chenxi Zeng, Dong Wang, Yunsong Zhou, Qiaojun Yu, Bingqi Jiang, Zhe Cao, Zhengbang Zhu, Zihan Guo, Xinyao Li, Delin Feng, Xiqian Yu, Yang Tang, Jingyuan Li, Jiafei Cao, Zhigang Wang, Qi Zhang, Linna Yin, Xudong Xu, Zhaoyang Lv, Kailin Li, Miao Tao, Duo An, Tianqun Lang, Shuangjia Zheng, Luyi Tian, Xin Chen, Yanyan Xu, Yao Mu, Xiaokang Yang, Fengming Shi, Shiquan Wang, Cewu Lu, Rui Wang, Zhaosheng Wang, Maoqing Yao, Guijin Wang, Xueming Li, Shuyi Zhang, Hao Zhou, Yuan Shen, Jingjing Zhang, Xujun Fu, Jinyu Meng, Tianfan Xue, Bin Zhao, Chunhua Shen, Lei Bai, Weinan Zhang, Bowen Zhou",
    "url": "https://doi.org/10.5281/zenodo.21535807"
  },
  {
    "date": "2026-07-12",
    "venue": "KSEM",
    "title": "LLM-Defender: Leveraging Large Language Models for Data Poisoning Protection in Federated Learning",
    "authors": "Xiangkai Zhou, Gengxiang Chen, Zihan Guo, Ming Cai, Linlin You",
    "url": "https://link.springer.com/chapter/10.1007/978-981-92-2859-1_32",
    "correspondingAuthors": [
      "Ming Cai",
      "Linlin You"
    ]
  },
  {
    "date": "2026-06-29",
    "venue": "arXiv",
    "title": "Clarus: Coordinating Autonomous Research Agents toward Web-Scale Scientific Collaboration",
    "authors": "Zihan Guo, Zeyi Chen, Zhiyu Chen, Zicai Cui, Shuai Shao, Bo Huang, Zhi Han, Yuanyi Song, Yuan Yuan, Chenxi Zeng, Xiaohang Nie, Zhengxi Yu, Hanwen Zhu, Junwei Liao, Ming Zhou, Yang Li, Yuanjian Zhou, Weinan Zhang",
    "url": "https://arxiv.org/abs/2606.30246",
    "correspondingAuthors": [
      "Weinan Zhang"
    ],
    "resources": {
      "project": "https://clarus.holosai.io"
    }
  },
  {
    "date": "2026-06-15",
    "venue": "Nature Sustainability",
    "title": "Rooftop photovoltaic-powered electric vehicle charging for accelerated decarbonization",
    "authors": "Linlin You, Rui Zhu, Paolo Santi, Carlo Ratti, A. T. D. Perera, Zihan Guo, Ziyi Huang, Shixiang Xing, Min Chen, Guonian Lü, Zheng Qin, Jinyue Yan",
    "url": "https://doi.org/10.1038/s41893-026-01854-3",
    "correspondingAuthors": [
      "Rui Zhu"
    ],
    "resources": {
      "github": "https://github.com/IntelligentSystemsLab/SolarCityEV"
    }
  },
  {
    "date": "2026-06-10",
    "venue": "arXiv",
    "title": "SkillJuror: Measuring How Agent Skill Organization Changes Runtime Behavior",
    "authors": "Zhiyu Chen, Zihan Guo, Bo Huang, Bingwei Lu, Jianghao Lin, Yuanjian Zhou, Weinan Zhang",
    "url": "https://arxiv.org/abs/2606.11543",
    "coFirstAuthors": [
      "Zhiyu Chen",
      "Zihan Guo"
    ],
    "correspondingAuthors": [
      "Jianghao Lin",
      "Yuanjian Zhou",
      "Weinan Zhang"
    ],
    "resources": {
      "hf": "https://huggingface.co/papers/2606.11543",
      "github": "https://github.com/zhiyuchen-ai/skill-juror"
    }
  },
  {
    "date": "2026-06-04",
    "venue": "AAAI 2027 (accepted)",
    "title": "LatentSkill: From In-Context Textual Skills to In-Weight Latent Skills for LLM Agents",
    "authors": "Aofan Yu, Chenyu Zhou, Tianyi Xu, Zihan Guo, Rong Shan, Zhihui Fu, Jun Wang, Weiwen Liu, Jianghao Lin",
    "url": "https://arxiv.org/abs/2606.06087",
    "coFirstAuthors": [
      "Aofan Yu",
      "Chenyu Zhou"
    ],
    "correspondingAuthors": [
      "Jun Wang",
      "Weiwen Liu",
      "Jianghao Lin"
    ],
    "resources": {
      "hf": "https://huggingface.co/papers/2606.06087",
      "github": "https://github.com/yuaofan0-oss/LatentSkill"
    }
  },
  {
    "date": "2026-05-30",
    "venue": "arXiv",
    "title": "SkillPager: Query-Adaptive Intra-Skill Navigation via Semantic Node Retrieval",
    "authors": "Zicai Cui, Zihan Guo, Weiwen Liu, Weinan Zhang",
    "url": "https://arxiv.org/abs/2606.00822"
  },
  {
    "date": "2026-04-09",
    "venue": "arXiv",
    "title": "Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering",
    "authors": "Chenyu Zhou, Huacan Chai, Wenteng Chen, Zihan Guo, Rong Shan, Yuanyi Song, Tianyi Xu, Yingxuan Yang, Aofan Yu, Weiming Zhang, Congming Zheng, Jiachen Zhu, Zeyu Zheng, Zhuosheng Zhang, Xingyu Lou, Changwang Zhang, Zhihui Fu, Jun Wang, Weiwen Liu, Jianghao Lin, Weinan Zhang",
    "url": "https://arxiv.org/abs/2604.08224",
    "coFirstAuthors": ["Zihan Guo"],
    "equalContributors": [
      "Huacan Chai", "Wenteng Chen", "Rong Shan", "Yuanyi Song", "Tianyi Xu",
      "Yingxuan Yang", "Aofan Yu", "Weiming Zhang", "Congming Zheng", "Jiachen Zhu"
    ],
    "correspondingAuthors": [
      "Jun Wang",
      "Weiwen Liu",
      "Jianghao Lin",
      "Weinan Zhang"
    ],
    "resources": {
      "hf": "https://huggingface.co/papers/2604.08224"
    }
  },
  {
    "date": "2026-03-30",
    "venue": "arXiv",
    "title": "Synergy: A Next-Generation General-Purpose Agent for Open Agentic Web",
    "authors": "Xiaohang Nie, Zihan Guo, Kezhuo Yang, Zhichong Zheng, Bochen Ge, Shuai Pan, Zeyi Chen, Youling Xiang, Yu Zhang, Weiwen Liu, Yuanjian Zhou, Weinan Zhang",
    "url": "https://arxiv.org/abs/2603.28428",
    "correspondingAuthors": [
      "Yuanjian Zhou",
      "Weinan Zhang"
    ],
    "resources": {
      "project": "https://synergy.holosai.io",
      "hf": "https://huggingface.co/papers/2603.28428",
      "github": "https://github.com/SII-Holos/synergy"
    }
  },
  {
    "date": "2026-03-22",
    "venue": "arXiv",
    "title": "SkillProbe: Security Auditing for Emerging Agent Skill Marketplaces via Multi-Agent Collaboration",
    "authors": "Zihan Guo, Zhiyu Chen, Xiaohang Nie, Jianghao Lin, Yuanjian Zhou, Weinan Zhang",
    "url": "https://arxiv.org/abs/2603.21019",
    "coFirstAuthors": [
      "Zihan Guo",
      "Zhiyu Chen"
    ],
    "correspondingAuthors": [
      "Yuanjian Zhou",
      "Weinan Zhang"
    ],
    "resources": {
      "project": "https://skillhub.holosai.io",
      "hf": "https://huggingface.co/papers/2603.21019"
    }
  },
  {
    "date": "2026-03-06",
    "venue": "Stanford Journal of AI/Web3 Law and Policy (forthcoming)",
    "title": "Distributed Legal Infrastructure for a Trustworthy Agentic Web",
    "authors": "Tomer Jordi Chaffer, Victor Jiawei Zhang, Sante Dino Facchini, Botao Amber Hu, Helena Rong, Zihan Guo, Xisen Wang, Carlos Santana, Giovanni De Gasperis",
    "url": "https://arxiv.org/abs/2603.06884",
    "correspondingAuthors": [
      "Tomer Jordi Chaffer",
      "Giovanni De Gasperis"
    ]
  },
  {
    "date": "2026-02-24",
    "venue": "arXiv",
    "title": "AWCP: A Workspace Delegation Protocol for Deep-Engagement Collaboration across Remote Agents",
    "authors": "Xiaohang Nie, Zihan Guo, Youliang Chen, Yuanjian Zhou, Weinan Zhang",
    "url": "https://arxiv.org/abs/2602.20493",
    "coFirstAuthors": [
      "Xiaohang Nie",
      "Zihan Guo"
    ],
    "correspondingAuthors": [
      "Yuanjian Zhou",
      "Weinan Zhang"
    ],
    "resources": {
      "github": "https://github.com/SII-Holos/awcp"
    }
  },
  {
    "date": "2026-01-18",
    "venue": "arXiv",
    "title": "Holos: A Web-Scale LLM-Based Multi-Agent System for the Agentic Web",
    "authors": "Xiaohang Nie, Zihan Guo, Zicai Cui, Jiachi Yang, Zeyi Chen, Leheyi De, Yu Zhang, Junwei Liao, Bo Huang, Yingxuan Yang, Zhi Han, Zimian Peng, Linyao Chen, Wenzheng Tom Tang, Zongkai Liu, Tao Zhou, Botao Amber Hu, Shuyang Tang, Jianghao Lin, Weiwen Liu, Muning Wen, Yuanjian Zhou, Weinan Zhang",
    "url": "https://arxiv.org/abs/2604.02334",
    "coFirstAuthors": [
      "Xiaohang Nie",
      "Zihan Guo"
    ],
    "correspondingAuthors": [
      "Yuanjian Zhou",
      "Weinan Zhang"
    ],
    "resources": {
      "project": "https://holosai.io"
    }
  },
  {
    "date": "2025-12-10",
    "venue": "TechRxiv",
    "title": "An agent ecosystem with task-driven hierarchical evolving reasoners catalyzing proof of intelligence",
    "authors": "Shuyang Tang, Zihan Guo, Yuanjian Zhou, Leheyi De, Linlin You, Weinan Zhang",
    "url": "https://doi.org/10.36227/techrxiv.176540311.11203219/v1",
    "coFirstAuthors": [
      "Shuyang Tang",
      "Zihan Guo"
    ],
    "correspondingAuthors": [
      "Weinan Zhang"
    ],
    "resources": {
      "github": "https://github.com/ZihanGuo1024/AETHER"
    }
  },
  {
    "date": "2025-09-16",
    "venue": "OpenReview",
    "title": "Does Your 3D Encoder Really Work? A simple yet effective pathway to real 3D scene understanding",
    "authors": "Haoyuan Li, Yanpeng Zhou, Yufei Gao, Tao Tang, Zihan Guo, Jianhua Han, Yu-Jie Yuan, Zhenyu Chen, Jia-Wang Bian, Hang Xu, Xiaodan Liang",
    "url": "https://openreview.net/forum?id=dTzu5vpQvs"
  },
  {
    "date": "2025-08-19",
    "venue": "arXiv",
    "title": "BetaWeb: Towards a Blockchain-enabled Trustworthy Agentic Web",
    "authors": "Zihan Guo, Yuanjian Zhou, Chenyi Wang, Linlin You, Minjie Bian, Weinan Zhang",
    "url": "https://arxiv.org/abs/2508.13787",
    "correspondingAuthors": [
      "Weinan Zhang"
    ],
    "resources": {
      "github": "https://github.com/ZihanGuo1024/BetaWeb"
    }
  },
  {
    "date": "2025-07-17",
    "venue": "Scientific Data",
    "title": "A City-scale and Harmonized Dataset for Global Electric Vehicle Charging Demand Analysis",
    "authors": "Zihan Guo, Linlin You, Rui Zhu, Yan Zhang, Chau Yuen",
    "url": "https://www.nature.com/articles/s41597-025-05584-7",
    "correspondingAuthors": [
      "Linlin You"
    ],
    "resources": {
      "dataset": "https://doi.org/10.5281/zenodo.15638530",
      "github": "https://github.com/IntelligentSystemsLab/CHARGED"
    }
  },
  {
    "date": "2025-04-20",
    "venue": "Nature Communications",
    "title": "A framework reforming personalized Internet of Things by federated meta-learning",
    "authors": "Linlin You, Zihan Guo, Chau Yuen, Calvin Yu-Chian Chen, Yan Zhang, H. Vincent Poor",
    "url": "https://doi.org/10.1038/s41467-025-59217-z",
    "correspondingAuthors": [
      "Chau Yuen"
    ],
    "resources": {
      "github": "https://github.com/IntelligentSystemsLab/generic_and_open_learning_federator"
    }
  },
  {
    "date": "2024-12-10",
    "venue": "Applied Intelligence",
    "title": "FedIBD: a federated learning framework in asynchronous mode for imbalanced data",
    "authors": "Yingwei Hou, Haoyuan Li, Zihan Guo, Weigang Wu, Rui Liu, Linlin You",
    "url": "https://doi.org/10.1007/s10489-024-06032-6",
    "correspondingAuthors": [
      "Linlin You"
    ]
  },
  {
    "date": "2024-01-15",
    "venue": "IEEE Internet of Things Journal",
    "title": "SLMFed: A stage-based and layerwise mechanism for incremental federated learning to assist dynamic and ubiquitous IoT",
    "authors": "Linlin You, Zihan Guo, Bingran Zuo, Yi Chang, Chau Yuen",
    "url": "https://doi.org/10.1109/JIOT.2024.3353793",
    "correspondingAuthors": [
      "Yi Chang"
    ]
  },
  {
    "date": "2023-05-09",
    "venue": "Journal of Advanced Transportation",
    "title": "Physical architecture simulation based on system dynamics modelling for an autonomous transportation system scenario",
    "authors": "Chen Liang, Zhenwu Chen, Liang Yang, Zihan Guo, Xianglong Feng, Zhijun Huang, Xiang Liu, Yuqing Qian, Yanqing Xu, Xiaochun Zhang, Ji Zhang",
    "url": "https://doi.org/10.1155/2023/9390468",
    "correspondingAuthors": [
      "Xiaochun Zhang",
      "Ji Zhang"
    ]
  },
  {
    "date": "2023-05-05",
    "venue": "Journal of Advanced Transportation",
    "title": "Information exchange pairs simulation method based on discrete event simulation for autonomous transportation system",
    "authors": "Ji Zhang, Zhenwu Chen, Liang Yang, Zihan Guo, Xianglong Feng, Xiang Liu, Zhijun Huang, Puyang Deng, Xiaochun Zhang, Chen Liang",
    "url": "https://doi.org/10.1155/2023/6909964",
    "correspondingAuthors": [
      "Xiaochun Zhang",
      "Chen Liang"
    ]
  },
  {
    "date": "2023-04-14",
    "venue": "Mathematics",
    "title": "ICMFed: An incremental and cost-efficient mechanism of federated meta-learning for driver distraction detection",
    "authors": "Zihan Guo, Linlin You, Sheng Liu, Junshu He, Bingran Zuo",
    "url": "https://doi.org/10.3390/math11081867",
    "correspondingAuthors": [
      "Linlin You"
    ]
  },
  {
    "date": "2022-07-19",
    "venue": "KSEM",
    "title": "Improving Parking Occupancy Prediction in Poor Data Conditions Through Customization and Learning to Learn",
    "authors": "Haohao Qu, Sheng Liu, Zihan Guo, Linlin You, Jun Li",
    "url": "https://doi.org/10.1007/978-3-031-10983-6_13",
    "correspondingAuthors": [
      "Jun Li"
    ],
    "resources": {
      "github": "https://github.com/Quhaoh233/CLL"
    }
  }
]

export const papers = publications.sort((a, b) => b.date.localeCompare(a.date))

export const publicationYears = [...new Set(papers.map(paper => paper.date.slice(0, 4)))]
