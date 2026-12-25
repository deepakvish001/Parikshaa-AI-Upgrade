import java.io.*;
import java.util.*;

public class Main {
    static int fewestGroups(int n, int[] lot) {
        int top = 0;
        for (int x : lot) top = Math.max(top, x);
        int[] cnt = new int[top + 1], below = new int[top + 1];
        for (int x : lot) cnt[x]++;
        int answer = 0;
        for (int v = 1; v <= top; v++) {
            if (cnt[v] == 0) continue;
            int chain = below[v] + cnt[v];
            answer = Math.max(answer, chain);  // viz: value
            for (int m = 2 * v; m <= top; m += v) below[m] = Math.max(below[m], chain);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] lot = new int[n];
        for (int i = 0; i < n; i++) lot[i] = in.nextInt();
        System.out.println(fewestGroups(n, lot));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
