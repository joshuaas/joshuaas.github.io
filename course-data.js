const COURSE = {
  "title": "科学研究中的机器学习方法",
  "byline": "杨智勇 · 中国科学院大学",
  "nav": [
    "课程概览",
    "课程内容及资料下载 ↗"
  ],
  "overviewTitle": "课程概览",
  "overview": [
    {
      "title": "数学基础串讲",
      "rows": [
        [
          "线性代数",
          "从几何直观入手，了解向量与矩阵的基本操作",
          "详细讲解矩阵导数"
        ],
        [
          "概率论",
          "概率论背后的哲思和原理"
        ]
      ]
    },
    {
      "title": "理论极小值",
      "quote": "For me, the theoretical minimum means just what you need to know in order to proceed to the next level. It means not fat encyclopedic textbooks that explains everything, but thin books that explain everything important",
      "credit": "— Susskind"
    },
    {
      "title": "AI + SCI",
      "rows": [
        [
          "AI&SCI",
          "已形成有机闭环，SCI早已对AI产生了深远的影响"
        ],
        [
          "AI4S",
          "随课程简单串讲经典的例子"
        ],
        [
          "S4AI",
          "在神经网络、生成模型中进行介绍"
        ]
      ],
      "examples": [
        "神经系统的电信号传递机制启发了现代人工神经网络及深度学习",
        "统计物理理论对早期生成模型产生了深远影响"
      ]
    },
    {
      "title": "课程目标",
      "tabs": [
        {
          "label": "计算机相关专业",
          "text": "弄懂底层公式和原理，多做习题，在自己的工作能够灵活的对其进行扩展、延伸"
        },
        {
          "label": "非计算机相关",
          "text": "重点掌握机器学习中的不同任务，每种任务相关的算法，公式记住结果，能够将科研工作中遇到的问题转换成一个机器学习问题，并且找到相关解法即可"
        }
      ]
    }
  ],
  "materialsTitle": "课程内容及资料下载",
  "groups": [
    "基础知识",
    "有监督学习基础理论",
    "深度学习简介",
    "有监督学习进阶原理",
    "无监督学习中的原理",
    "大模型与Agent初探"
  ],
  "lessons": [
    {
      "number": "01",
      "group": "基础知识",
      "title": "绪论",
      "summary": "介绍课程的主要内容与学习目标。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/01/slides/%E7%AC%AC%E4%B8%80%E7%AB%A0%20%E7%BB%AA%E8%AE%BA.pdf"
        }
      ]
    },
    {
      "number": "02",
      "group": "基础知识",
      "title": "线性代数复习",
      "summary": "从几何直观理解向量与矩阵的基本操作，学习矩阵导数。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/02/slides/%E7%AC%AC%E4%BA%8C%E7%AB%A0%20%E7%BA%BF%E6%80%A7%E4%BB%A3%E6%95%B0%E5%9F%BA%E7%A1%80.pdf"
        },
        {
          "label": "板书↓",
          "url": "https://joshuaas.github.io/assets/teaching/02/board_notes/%E7%AC%AC%E4%BA%8C%E7%AB%A0%20%E6%9D%BF%E4%B9%A6.pdf"
        },
        {
          "label": "附加材料 · 无穷小体积变换的严格推导↓",
          "url": "https://joshuaas.github.io/assets/teaching/02/additional_materials/%E6%97%A0%E7%A9%B7%E5%B0%8F%E4%BD%93%E7%A7%AF%E5%8F%98%E6%8D%A2%E7%9A%84%E4%B8%A5%E6%A0%BC%E6%8E%A8%E5%AF%BC.pdf"
        }
      ]
    },
    {
      "number": "03",
      "group": "基础知识",
      "title": "概率统计复习",
      "summary": "介绍概率与统计的基本概念，理解其背后的哲思和原理。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/03/slides/%E7%AC%AC%E4%B8%89%E7%AB%A0%20%E6%A6%82%E7%8E%87%E7%BB%9F%E8%AE%A1%E5%9F%BA%E7%A1%80.pdf"
        },
        {
          "label": "板书↓",
          "url": "https://joshuaas.github.io/assets/teaching/03/board_notes/%E7%AC%AC%E4%B8%89%E7%AB%A0%20%E6%9D%BF%E4%B9%A6.pdf"
        },
        {
          "label": "附加材料 · 概率换元与守恒律↓",
          "url": "https://joshuaas.github.io/assets/teaching/03/additional_materials/%E6%A6%82%E7%8E%87%E6%8D%A2%E5%85%83%E4%B8%8E%E5%AE%88%E6%81%92%E5%BE%8B.pdf"
        }
      ]
    },
    {
      "number": "04",
      "group": "有监督学习基础理论",
      "title": "回归",
      "summary": "介绍回归任务的建模方法与基本原理。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/04/slides/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E5%9B%9E%E5%BD%92.pdf"
        },
        {
          "label": "板书↓",
          "url": "https://joshuaas.github.io/assets/teaching/04/board_notes/%E7%AC%AC%E5%9B%9B%E7%AB%A0%20%E6%9D%BF%E4%B9%A6.pdf"
        },
        {
          "label": "附加材料 · 投影矩阵的像空间与最小二乘↓",
          "url": "https://joshuaas.github.io/assets/teaching/04/additional_materials/%E6%8A%95%E5%BD%B1%E7%9F%A9%E9%98%B5%E7%9A%84%E5%83%8F%E7%A9%BA%E9%97%B4%E4%B8%8E%E6%9C%80%E5%B0%8F%E4%BA%8C%E4%B9%98.pdf"
        }
      ]
    },
    {
      "number": "05",
      "group": "有监督学习基础理论",
      "title": "分类",
      "summary": "介绍分类相关的统计原理、基于梯度的优化算法及其物理实质。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/05/slides/%E7%AC%AC%E4%BA%94%E7%AB%A0%20%E5%88%86%E7%B1%BB.pdf"
        },
        {
          "label": "板书↓",
          "url": "https://joshuaas.github.io/assets/teaching/05/board_notes/%E7%AC%AC%E4%BA%94%E7%AB%A0%20%E6%9D%BF%E4%B9%A6.pdf"
        }
      ]
    },
    {
      "number": "06",
      "group": "深度学习简介",
      "title": "基础篇",
      "summary": "生物学原理如何启发非线性模型设计？本章从神经突触模型出发导出多层感知机模型，利用矩阵求导规则导出反向传播规则，并介绍深度学习的广义正则化原则及诱导偏差。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/06/slides/%E7%AC%AC%E5%85%AD%E7%AB%A0%20%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0-%E5%9F%BA%E7%A1%80%E7%AF%87.pdf"
        },
        {
          "label": "板书↓",
          "url": "https://joshuaas.github.io/assets/teaching/06/board_notes/%E7%AC%AC%E5%85%AD%E7%AB%A0%20%E6%9D%BF%E4%B9%A6.pdf"
        }
      ]
    },
    {
      "number": "07",
      "group": "深度学习简介",
      "title": "进阶篇",
      "summary": "如何针对具体科学领域中的不同数据设计深度学习网络？\n1）高维数据、时序数据和图数据对应的深度学习/大模型方法；\n2）讲解 AlphaFold、AlphaFold2 及其他具有代表性的化学、生物领域应用；\n3）针对表格小数据的表格大模型；\n4）针对物理数据的物理启发模型。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/07/slides/%E7%AC%AC%E4%B8%83%E7%AB%A0%20%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0-%E8%BF%9B%E9%98%B6%E7%AF%87.pdf"
        },
        {
          "label": "板书↓",
          "url": "https://joshuaas.github.io/assets/teaching/07/board_notes/%E7%AC%AC%E4%B8%83%E7%AB%A0_%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%E8%BF%9B%E9%98%B6_%E7%90%86%E8%AE%BA%E6%9E%81%E5%B0%8F%E5%80%BC%E8%AE%B2%E4%B9%89.pdf"
        },
        {
          "label": "附加材料 · PINN&Neural Operator↓",
          "url": "https://joshuaas.github.io/assets/teaching/07/additional_materials/PINN&Neural%20Operator.pdf"
        },
        {
          "label": "附加材料 · PINN&Neural Operator slides↓",
          "url": "https://joshuaas.github.io/assets/teaching/07/additional_materials/PINN&Neural%20Operator%20slides.pdf"
        }
      ]
    },
    {
      "number": "08",
      "group": "有监督学习进阶原理",
      "title": "间隔理论（选修）",
      "summary": "介绍间隔理论及其在深度学习中的应用。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/08/slides/%E7%AC%AC8%E7%AB%A0_%E9%97%B4%E9%9A%94%E7%90%86%E8%AE%BA.pdf"
        }
      ]
    },
    {
      "number": "09",
      "group": "有监督学习进阶原理",
      "title": "模型集成",
      "summary": "多个模型如何产生比单模型更好的结果？本章主要介绍传统模型集成的 Bagging/Boosting 原则。在此基础上，探索大模型时代的延伸，讲解 DeepSeek-MoE。最后，对大模型推理中 Test-time Scaling 涉及的集成思想进行简要介绍。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/09/slides/%E7%AC%AC9%E7%AB%A0_%E6%A8%A1%E5%9E%8B%E9%9B%86%E6%88%90.pdf"
        }
      ]
    },
    {
      "number": "10",
      "group": "无监督学习中的原理",
      "title": "基础篇",
      "summary": "依据对比及重构准则，梳理 SOTA 的对比学习、聚类及生成模型。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/10/slides/%E7%AC%AC10%E7%AB%A0%E6%97%A0%E7%9B%91%E7%9D%A3%E5%AD%A6%E4%B9%A0.pdf"
        }
      ]
    },
    {
      "number": "11",
      "group": "无监督学习中的原理",
      "title": "扩散生成模型",
      "summary": "从物理、随机微分方程视角讲解扩散生成模型。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/11/slides/%E7%AC%AC11%E7%AB%A0-%E7%94%9F%E6%88%90%E6%A8%A1%E5%9E%8B.pdf"
        }
      ]
    },
    {
      "number": "12",
      "group": "大模型与Agent初探",
      "title": "大模型与Agent初探",
      "summary": "介绍大模型与 Agent 的主要训练、推理技术。",
      "links": [
        {
          "label": "课件↓",
          "url": "https://joshuaas.github.io/assets/teaching/12/slides/%E7%AC%AC%E5%8D%81%E4%BA%8C%E7%AB%A0%E5%A4%A7%E8%AF%AD%E8%A8%80%E6%A8%A1%E5%9E%8B%E4%B8%8E%E6%99%BA%E8%83%BD%E4%BD%93.pdf"
        }
      ]
    }
  ],
  "outlineLabel": "查看完整大纲 +",
  "footer": {
    "byline": "杨智勇 · 中国科学院大学",
    "label": "返回个人主页 ↗",
    "url": "https://joshuaas.github.io/"
  }
}
;
