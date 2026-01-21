<template>
  <div class="exam-view">
    <div class="exam_top">
      <div class="examTopBox examTopLeft">
        {{ examDetail.name }} (共{{ questionList.length }}题)
      </div>
      <div class="examTopBox examTopCenter">剩余时间：{{ times }}</div>
      <div class="examTopBox examTopRight">
        <el-button type="danger" @click="leaveExam">退出考试</el-button>
      </div>
    </div>
    <div class="exam_top_kong"></div>
    <el-card v-if="endType" class="score_view">
      <div class="score_item" v-if="ismark">
        考试成绩：<span class="score_num">{{ scoreChange() }}</span>
      </div>
      <div class="score_item" v-else>已完成，等待批阅</div>
      <div class="btn_view">
        <el-button
          class="analysis"
          v-if="!analysisType"
          type="primary"
          @click="viewAnalysis"
          >查看解析</el-button
        >
        <el-button class="end" type="danger" @click="endExam"
          >结束考试</el-button
        >
      </div>
    </el-card>
    <el-card
      class="question_list"
      v-if="(!submitType && !analysisType) || (submitType && analysisType)"
    >
      <div class="question" v-for="(item, index) in questionList" :key="index">
        <div class="questionTitle">
          {{ index + 1 }}、{{ item.questionname }}
        </div>
        <div class="optionList">
          <div
            class="option"
            v-for="(items, indexs) in item.optionList"
            :key="indexs"
          >
            {{ codeChange(indexs) }}：{{ items.text }}
          </div>
        </div>
        <div class="answer" v-if="!submitType">
          <el-select
            v-model="item.myanswer"
            placeholder="输入答案"
            :multiple="item.type == 1"
            v-if="item.type == 0 || item.type == 1 || item.type == 2"
          >
            <el-option
              v-for="(items, indexs) in item.optionList"
              :label="codeChange(indexs)"
              :value="codeChange(indexs)"
              :key="indexs"
            ></el-option>
          </el-select>
          <el-input
            v-model="item.myanswer"
            placeholder="输入答案"
            v-if="item.type == 3"
          ></el-input>
        </div>
        <div class="answer" v-if="submitType">
          <div>我的答案：{{ item.myanswer }}</div>
          <div>得分：{{ item.myscore }}</div>
        </div>
        <el-collapse v-if="submitType" model-value="1" class="analysis_view">
          <el-collapse-item title="查看解析" name="1">
            <div class="analysis">解析：{{ item.analysis }}</div>
          </el-collapse-item>
        </el-collapse>
        <el-divider v-if="questionList.length - 1 != index" />
      </div>
      <div class="btn_view" v-if="!submitType">
        <el-button class="submit" type="success" @click="save"
          >立即交卷</el-button
        >
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, nextTick, getCurrentInstance, computed, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ElMessageBox } from "element-plus";
import moment from "moment";
const route = useRoute();
const context = getCurrentInstance()?.appContext.config.globalProperties;
//初始化
const id = ref(0);
const init = () => {
  if (route.query.id) {
    id.value = route.query.id;
    getSession();
    getExamination();
    getQuestionList();
  }
};
//获取用户信息
const user = ref({});
const getSession = () => {
  context
    ?.$http({
      url: `${context?.$toolUtil.storageGet("frontSessionTable")}/session`,
      method: "get",
    })
    .then((res) => {
      user.value = res.data.data;
    });
};
//获取试卷详情
const examDetail = ref({});
const examTime = ref(0);
const timeInter = ref(null);
const getExamination = () => {
  context
    ?.$http({
      url: `exampaper/info/${id.value}`,
      method: "get",
    })
    .then((res) => {
      examDetail.value = res.data.data;
      examTime.value = Number(res.data.data.time * 60);
      timeInter.value = setInterval(() => {
        examTime.value--;
      }, 1000);
    });
};
const times = computed(() => {
  if (!examTime.value) return "0秒";
  let time = examTime.value;
  if (time) {
    if (time > 60 && time < 3600) {
      time = `${parseInt(time / 60)}分钟${parseInt(time % 60)}秒`;
    } else if (time >= 3600 && time < 3600 * 24) {
      time = `${parseInt(time / 3600)}小时${parseInt(
        (time % 3600) / 60,
      )}分钟${parseInt(time % 60)}秒`;
    } else if (time >= 3600 * 24) {
      time = `${parseInt((time / 3600) * 24)}天${parseInt(
        ((time % 3600) * 24) / 3600,
      )}小时${parseInt((time % 3600) / 60)}分${parseInt(time % 60)}秒`;
    } else {
      if (parseInt(time) <= 0) {
        time = "0秒";
        //自动交卷
        questionList.value.forEach((item) => {
          if (item.type == 0 || item.type == 2) {
            if (item.answer === item.myanswer) {
              item.myscore = item.score;
            } else {
              item.myscore = 0;
            }
          } else if (item.type == 1) {
            item.myanswer = item.myanswer.sort().join(",");
            if (item.answer === item.myanswer) {
              item.myscore = item.score;
            } else {
              item.myscore = 0;
            }
          } else if (item.type == 3) {
            if (item.answer === item.myanswer) {
              item.myscore = item.score;
            } else {
              item.myscore = 0;
            }
          }
          saverecord(item);
        });
        clearInterval(timeInter.value);
        submitType.value = true;
        endType.value = true;
      } else {
        time = parseInt(time) + "秒";
      }
    }
  }
  return time;
});
//交卷状态
const submitType = ref(false);
const endType = ref(false);
//是否查看解析
const analysisType = ref(false);
//试题
const questionList = ref([]);
const ismark = ref(1);
const getQuestionList = () => {
  context
    ?.$http({
      url: "examquestion/page",
      method: "get",
      params: {
        page: 1,
        limit: 1000,
        sort: "sequence",
        paperid: id.value,
      },
    })
    .then((res) => {
      res.data.data.list.forEach((item) => {
        if (item.options) {
          item.optionList = JSON.parse(item.options);
        } else {
          item.optionList = [];
        }
      });
      questionList.value = res.data.data.list;
    });
};
//获取选项
const codeChange = (type) => {
  let arr = ["A", "B", "C", "D"];
  return arr[type];
};

//退出考试
const leaveExam = () => {
  ElMessageBox.confirm(`是否退出考试？`, "提示", {
    confirmButtonText: "是",
    cancelButtonText: "否",
    type: "warning",
  })
    .then(() => {
      history.back();
    })
    .catch((_) => {});
};
//结束考试
const endExam = () => {
  history.back();
};
//提交考试记录
const saverecord = (row) => {
  let arr = {
    userid: user.value.id,
    username: user.value.xingming,
    paperid: examDetail.value.id,
    papername: examDetail.value.name,
    questionid: parseInt(row.id),
    questionname: row.questionname,
    options: row.options ? row.options : "[]",
    score: row.score,
    answer: row.answer,
    analysis: row.analysis,
    myanswer: row.myanswer,
    myscore: row.myscore,
    type: row.type,
    ismark: ismark.value,
  };
  context
    ?.$http({
      url: "examrecord/save",
      method: "POST",
      data: arr,
    })
    .then((res) => {});
};
//查看解析
const viewAnalysis = () => {
  analysisType.value = true;
};
//交卷
const save = () => {
  ElMessageBox.confirm(`是否完成考试？`, "提示", {
    confirmButtonText: "是",
    cancelButtonText: "否",
    type: "warning",
  })
    .then(() => {
      questionList.value.forEach((item) => {
        if (item.type == 0 || item.type == 2) {
          if (item.answer === item.myanswer) {
            item.myscore = item.score;
          } else {
            item.myscore = 0;
          }
        } else if (item.type == 1) {
          item.myanswer = item.myanswer.sort().join(",");
          if (item.answer === item.myanswer) {
            item.myscore = item.score;
          } else {
            item.myscore = 0;
          }
        } else if (item.type == 3) {
          if (item.answer === item.myanswer) {
            item.myscore = item.score;
          } else {
            item.myscore = 0;
          }
        }
        saverecord(item);
      });
      clearInterval(timeInter.value);
      submitType.value = true;
      endType.value = true;
    })
    .catch((_) => {});
};
//分数统计
const scoreChange = () => {
  let score = 0;
  for (let x in questionList.value) {
    score += parseFloat(questionList.value[x].myscore);
  }
  return score;
};
init();
</script>

<style lang="scss" scoped>
.exam_top {
  // 考试名称
  .examTopLeft {
  }
  //时间
  .examTopCenter {
  }
  // 退出考试盒子
  .examTopRight {
    // 按钮
    :deep(.el-button--danger) {
    }
    // 按钮悬浮
    :deep(.el-button--danger:hover) {
    }
  }
}

// 答题区域
.question_list {
  // 答题盒子
  .question {
    // 分割线
    :deep(.el-divider) {
      margin: 24px 0;
      display: block;
      width: 100%;
      height: 0;
    }
    // 题目
    .questionTitle {
      // 单选题
      :deep(.el-tag--success) {
        background-color: #f0f9eb;
        color: #67c23a;
        font-size: inherit;
        border-color: #e1f3d8;
      }
      // 判断题
      :deep(.el-tag--danger) {
        background-color: #fef0f0;
        color: #f56c6c;
        font-size: inherit;
        border-color: #fde2e2;
      }
      // 填空题
      :deep(.el-tag--info) {
        background-color: #f4f4f5;
        color: #909399;
        font-size: inherit;
        border-color: #e9e9eb;
      }
      // 多选题
      :deep(.el-tag--warning) {
        background-color: #fdf6ec;
        color: #e6a23c;
        font-size: inherit;
        border-color: #faecd8;
      }
    }
    // 选项列表
    .optionList {
      padding: 10px 0;
      text-indent: 2rem;

      .option {
        padding: 0 0 10px;
      }
    }
    // 答案盒子
    .answer {
      padding: 10px 0;
      // 输入框
      :deep(.answer_inp) {
        border: 1px solid #ddd;
        padding: 0 10px;
        width: calc(100% - 120px);
        line-height: 36px;
        box-sizing: border-box;
        height: 36px;
      }
      // 下拉框
      :deep(.el-select) {
        border: 1px solid #ddd;
        border-radius: 0;
        padding: 0 10px;
        width: calc(100% - 120px);
        line-height: 36px;
        box-sizing: border-box;
        //去掉默认样式
        .select-trigger {
          height: 100%;
          .el-input {
            height: 100%;
          }
        }
      }
      // 答案正确
      :deep(.el-tag--success) {
        background-color: #f0f9eb;
        color: #67c23a;
        font-size: inherit;
        border-color: #e1f3d8;
      }
      // 答案错误
      :deep(.el-tag--danger) {
        background-color: #fef0f0;
        color: #f56c6c;
        font-size: inherit;
        border-color: #fde2e2;
      }
    }
    // 解析盒子
    :deep(.analysis_view) {
      border: 1px solid #eee;
      padding: 0 10px;
      // 标题
      .el-collapse-item__header {
        font-size: inherit;
        // 图标
        .el-icon {
          color: #999;
        }
      }
      .el-collapse-item__wrap {
        border-bottom: none;
      }
      // 内容区
      .el-collapse-item__content {
        border: 1px solid #ebeef5;
        font-size: inherit;
        border-width: 0 0 1px;
        // 正确答案
        .right_view {
          color: inherit;
          text-indent: 2rem;
          font-size: inherit;
        }
        // 解析
        .analysis {
          color: inherit;
          text-indent: 2rem;
          font-size: inherit;
        }
      }
    }
  }
  // 按钮盒子
  .btn_view {
    // 提交
    :deep(.el-button--success) {
    }
    // 提交-悬浮
    :deep(.el-button--success:hover) {
    }
    // 下一题
    :deep(.el-button--warning) {
    }
    // 下一题-悬浮
    :deep(.el-button--warning:hover) {
    }
    // 查看解析
    :deep(.el-button--primary) {
    }
    // 查看解析-悬浮
    :deep(.el-button--primary:hover) {
    }
    // 结束考试
    :deep(.el-button--danger) {
    }
    // 结束考试-悬浮
    :deep(.el-button--danger:hover) {
    }
  }
}
// 成绩盒子
.score_view {
  .score_item {
  }
  .score_num {
  }
}
</style>
<style lang="scss">
/*总盒子*/
.exam-view {
  background: url(http://clfile.zggen.cn/20250118/93a2e61371a947e89d2228083f5fd8c9.gif);
}
/*头部 盒子*/
.exam-view .exam_top {
  width: 100%;
  height: 60px;
  padding: 0px calc((100% - 1180px) / 2) !important;
  display: flex;
  background: var(--theme) !important;
  box-sizing: border-box;
  align-items: center;
  justify-content: space-between;
  position: fixed !important;
  top: 0px;
  left: 0px;
  z-index: 99;
  font-size: 16px;
  color: #fff;
}
/*试卷名称*/
.exam-view .exam_top .examTopLeft {
  width: calc(33.3333%) !important;
  text-align: left;
}
/*试卷*/
.exam-view .exam_top .examTopCenter {
  width: calc(33.3333%) !important;
  text-align: center;
}
/*按钮 盒子*/
.exam-view .exam_top .examTopRight {
  width: calc(33.3333%) !important;
  text-align: right;
}
/*按钮*/
.exam-view .exam_top .examTopRight .endBtn {
  margin: 0px 10px 0px 0px;
  padding: 0px 10px;
  width: auto;
  height: 32px;
  font-size: inherit;
  color: #fff;
  border-radius: 4px;
  border: 0px;
  background: none;
  cursor: pointer;
}

/*试卷内容 盒子*/
.exam-view .question_list {
  width: 1200px;
  margin: 60px auto 0px;
  padding: 20px 0;
  border: none;
  box-shadow: none;
  font-size: 15px;
  color: rgb(102, 102, 102);
  background: none;
}
.exam-view .question_list .el-card__body {
  padding: 0;
}
/*题目 盒子*/
.exam-view .question_list .question {
  width: 100%;
  display: block;
  padding: 20px;
  border: 1px solid rgb(238, 238, 238);
  margin: 0px 0px 20px;
  border-radius: 4px;
  background: #fff;
}
/*标题*/
.exam-view .question_list .question .questionTitle {
  width: 100%;
  font-size: 16px;
  color: #333;
  font-weight: 600;
}

/*按钮 盒子*/
.exam-view .btn_view {
  width: 100%;
  margin: 30px 0px 20px;
  padding: 0px;
  clear: both;
  text-align: center;
}
/*查看解析*/
.exam-view .btn_view .el-button--primary {
  margin: 0px 10px 0px 0px;
  padding: 0px 10px;
  width: auto;
  height: 34px;
  font-size: 15px;
  color: rgb(255, 255, 255);
  border-radius: 4px;
  border: 0px;
  background: rgba(254, 176, 67, 1);
  cursor: pointer;
}
.exam-view .btn_view .el-button--primary:hover {
}
/*下一题*/
.exam-view .btn_view .el-button--warning {
  margin: 0px 10px 0px 0px;
  padding: 0px 10px;
  width: auto;
  height: 34px;
  font-size: 15px;
  color: rgb(255, 255, 255);
  border-radius: 4px;
  border: 0px;
  background: rgba(80, 200, 160, 1);
  cursor: pointer;
}
.exam-view .btn_view .el-button--warning:hover {
}
/*提交*/
.exam-view .btn_view .el-button--success {
  margin: 0px 10px 0px 0px;
  padding: 0px 10px;
  width: auto;
  height: 34px;
  font-size: 15px;
  color: rgb(255, 255, 255);
  border-radius: 4px;
  border: 0px;
  background: var(--theme);
  cursor: pointer;
}
.exam-view .btn_view .el-button--success:hover {
}
/*结束考试*/
.exam-view .btn_view .el-button--danger {
  margin: 0px 10px 0px 0px;
  padding: 0px 10px;
  width: auto;
  height: 34px;
  font-size: 15px;
  color: rgb(255, 255, 255);
  border-radius: 4px;
  border: 0px;
  background: rgb(240, 110, 110);
  cursor: pointer;
}
.exam-view .btn_view .el-button--danger:hover {
}

/*成绩盒子*/
.exam-view .score_view {
  width: 1200px;
  margin: 80px auto 30px;
  box-shadow: none;
  border: 1px solid rgba(255, 255, 255, 0.19);
  border-radius: 0px;
  background: rgba(255, 255, 255, 0.125);
}
/*item*/
.exam-view .score_view .score_item {
  padding: 10px 20px;
  text-align: center;
  font-size: 24px;
  color: rgb(51, 51, 51);
}
/*分数*/
.exam-view .score_view .score_item .score_num {
  font-size: 26px;
  color: rgb(255, 0, 0);
}
</style>
