<%@ page contentType="text/html; charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<c:set var="pageTitle" value="${mode == 'edit' ? '게시글 수정' : '게시글 작성'}" />
<%@ include file="/WEB-INF/views/board/header.jsp" %>

<c:choose>
    <c:when test="${mode == 'edit'}">
        <c:url var="formAction" value="/board/edit/${board.num}/update" />
    </c:when>
    <c:otherwise>
        <c:url var="formAction" value="/board/write" />
    </c:otherwise>
</c:choose>

<c:if test="${not empty message}">
    <div class="alert alert-info"><c:out value="${message}"/></div>
</c:if>
<form id="board-form" action="${formAction}" method="post" class="board-form">
    <input type="hidden" name="${_csrf.parameterName}" value="${_csrf.token}"/>
    <input type="hidden" name="page" value="${param.page}"/>
    <input type="hidden" name="searchType" value="${param.searchType}"/>
    <input type="hidden" name="keyword" value="${param.keyword}"/>
    <input type="hidden" name="sort" value="${param.sort}"/>

    <div style="display:flex; justify-content:space-between;">
        <h2 class="page-title" style="display:flex;"><c:out value="${pageTitle}" /></h2>
        <button type="submit" class="btn btn-primary">저장</button>
    </div>
    <div class="form-row">
        <label for="title">제목</label>
        <input type="text" id="title" name="title" maxlength="35" value="${fn:escapeXml(board.title)}">
    </div>
</form>
<div id="editor" style="height: 500px;"></div>

<%@ include file="/WEB-INF/views/common/footer.jsp" %>
<script>
    var data = ${empty board.contents ? 'null' : board.contents};
</script>
<script src="https://cdn.jsdelivr.net/npm/quill@2.0.3/dist/quill.js"></script>
<script src="${pageContext.request.contextPath}/resources/js/board_write.js"></script>