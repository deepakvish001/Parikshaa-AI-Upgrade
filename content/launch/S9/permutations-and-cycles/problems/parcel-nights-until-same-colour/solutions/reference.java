import java.io.*;
import java.util.*;

public class Main {
    // p[i] and c[i] are given for i = 1..n. Return the n answers.
    static int[] returnTimes(int n, int[] p, int[] c) {
        int[] answer = new int[n];
        int[] seen = new int[n + 1];
        int[] ring = new int[n];
        boolean[] done = new boolean[n + 1];
        for (int start = 1; start <= n; start++) {
            if (done[start]) continue;
            int size = 0;
            for (int at = start; !done[at]; at = p[at]) {
                done[at] = true;
                ring[size++] = at;
            }
            for (int i = 2 * size - 1; i >= 0; i--) {
                int shelf = ring[i % size];
                if (i < size) answer[shelf - 1] = seen[c[shelf]] - i;  // viz: gap
                seen[c[shelf]] = i;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        int[] c = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        for (int i = 1; i <= n; i++) c[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : returnTimes(n, p, c)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
