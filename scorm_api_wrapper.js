/* scorm_api_wrapper.js
 * 簡單的 SCORM 1.2 API 包裝器
 * - 提供 init/finish/get/set/commit
 * - 支援離線模式（localStorage 備援）
 * - 記錄嘗試次數、分數、完成狀態
 */

var scorm = (function() {
    // 私有變數
    var _api = null;
    var _initialized = false;
    var _mode = 'offline';

    // 尋找 SCORM API
    function _findAPI(win) {
        var findTries = 0;
        while ((win.API == null) && (win.parent != null) && (win.parent != win)) {
            findTries++;
            if (findTries > 10) return null;
            win = win.parent;
        }
        return win.API || null;
    }

    // 確保值是字串
    function _stringify(val) {
        switch (typeof val) {
            case 'object': return JSON.stringify(val);
            case 'undefined': return '';
            default: return val + '';
        }
    }

    // 初始化連線
    function init() {
        if (_initialized) return true;

        try {
            _api = _findAPI(window) || 
                   (window.opener && _findAPI(window.opener)) || 
                   null;
        } catch (e) {
            console.warn("SCORM: 找不到 API", e);
            _api = null;
        }

        if (_api) {
            var result = _api.LMSInitialize("");
            _initialized = (result === "true" || result === true);
            _mode = _initialized ? 'scorm' : 'offline';
            console.log("SCORM: " + (_initialized ? "已連線" : "初始化失敗"));
        } else {
            console.log("SCORM: 未找到 LMS API，使用離線模式");
        }

        return _initialized;
    }

    // 結束連線
    function finish() {
        if (!_initialized) return;
        
        if (_mode === 'scorm') {
            try {
                _api.LMSCommit("");
                _api.LMSFinish("");
                _initialized = false;
                console.log("SCORM: 已結束連線");
            } catch (e) {
                console.error("SCORM: 結束時發生錯誤", e);
            }
        }
    }

    // 讀取值
    function getValue(key) {
        if (_mode === 'scorm') {
            try {
                var value = _api.LMSGetValue(key);
                return value;
            } catch (e) {
                console.warn("SCORM: 讀取失敗", key, e);
                return "";
            }
        } else {
            return localStorage.getItem('scorm_' + key) || "";
        }
    }

    // 設定值
    function setValue(key, val) {
        val = _stringify(val);
        
        if (_mode === 'scorm') {
            try {
                var result = _api.LMSSetValue(key, val);
                _api.LMSCommit("");
                return result === "true" || result === true;
            } catch (e) {
                console.warn("SCORM: 設定失敗", key, val, e);
                return false;
            }
        } else {
            try {
                localStorage.setItem('scorm_' + key, val);
                return true;
            } catch (e) {
                console.warn("SCORM: 離線儲存失敗", e);
                return false;
            }
        }
    }

    // 讀取自訂資料
    function getSuspendData() {
        var data = getValue('cmi.suspend_data');
        try {
            return data ? JSON.parse(data) : {};
        } catch (e) {
            return {};
        }
    }

    // 儲存自訂資料
    function setSuspendData(data) {
        return setValue('cmi.suspend_data', JSON.stringify(data));
    }

    // 增加嘗試次數
    function incrementAttempt() {
        var data = getSuspendData();
        data.attempts = (data.attempts || 0) + 1;
        setSuspendData(data);
        return data.attempts;
    }

    // 取得嘗試次數
    function getAttempts() {
        var data = getSuspendData();
        return data.attempts || 0;
    }

    // 設定分數
    function setScore(raw, max) {
        if (typeof max !== 'undefined') {
            setValue('cmi.core.score.max', max);
        }
        return setValue('cmi.core.score.raw', raw);
    }

    // 設定完成狀態
    function setCompletion(status) {
        if (status !== 'completed' && status !== 'incomplete') {
            console.warn("SCORM: 無效的完成狀態", status);
            return false;
        }
        return setValue('cmi.core.lesson_status', status);
    }

    // 取得學生姓名
    function getStudentName() {
        return getValue('cmi.core.student_name');
    }

    // 對外公開的 API
    return {
        init: init,
        finish: finish,
        getValue: getValue,
        setValue: setValue,
        getSuspendData: getSuspendData,
        setSuspendData: setSuspendData,
        incrementAttempt: incrementAttempt,
        getAttempts: getAttempts,
        setScore: setScore,
        setCompletion: setCompletion,
        getStudentName: getStudentName
    };
})();
