import java.io.*;
import java.util.*;

public class Main {
    static int fewestNurses(int[] need, int[][] blocks) {
        int m = need.length;
        List<List<Integer>> starts = new ArrayList<>();
        for (int h = 0; h <= m + 1; h++) starts.add(new ArrayList<>());
        for (int[] b : blocks) starts.get(b[0]).add(b[1]);
        int[] leaving = new int[m + 2];
        PriorityQueue<Integer> waiting = new PriorityQueue<>(Collections.reverseOrder());
        int on = 0, called = 0;
        for (int h = 1; h <= m; h++) {
            for (int r : starts.get(h)) waiting.add(r);
            on -= leaving[h];
            while (on < need[h - 1]) {
                if (waiting.isEmpty() || waiting.peek() < h) return -1;
                int end = waiting.poll();
                leaving[end + 1]++;
                on++;  // viz: call
                called++;
            }
        }
        return called;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[] need = new int[m];
        for (int i = 0; i < m; i++) need[i] = in.nextInt();
        int[][] blocks = new int[n][2];
        for (int[] b : blocks) {
            b[0] = in.nextInt();
            b[1] = in.nextInt();
        }
        System.out.println(fewestNurses(need, blocks));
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
